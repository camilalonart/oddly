import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const ALLOWED_ORIGINS = [
  'https://www.camilalonart.com',
  'https://camilalonart.com',
  'http://localhost:5173',
];

function corsHeaders(origin: string | null) {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

function validateAndNormalizeWord(raw: string, allowHyphen: boolean, allowApostrophe: boolean, accentFold: boolean) {
  const trimmed = raw.normalize('NFC').trim();
  if (!trimmed) return { valid: false, error: 'empty', normalized: '' };
  if (/[\s,;/|\\+&]/.test(trimmed)) return { valid: false, error: 'multiple_words', normalized: '' };
  if (/^(https?:\/\/|www\.)|\.(com|org|net|io|co|es|app)\b/i.test(trimmed)) {
    return { valid: false, error: 'url_forbidden', normalized: '' };
  }
  const cleaned = trimmed.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
  if (!cleaned || cleaned.length > 40 || new TextEncoder().encode(cleaned).length > 60) {
    return { valid: false, error: 'too_long', normalized: '' };
  }
  if (/^\d+$/.test(cleaned)) return { valid: false, error: 'numbers_only', normalized: '' };
  const extras = `${allowHyphen ? '-' : ''}${allowApostrophe ? "'’" : ''}`;
  if (!new RegExp(`^[\\p{L}\\p{N}${extras}]+$`, 'u').test(cleaned)) {
    return { valid: false, error: 'invalid_chars', normalized: '' };
  }
  let normalized = cleaned.toLowerCase();
  if (accentFold) {
    normalized = normalized.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  }
  return { valid: true, normalized };
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  const headers = { ...corsHeaders(origin), 'Content-Type': 'application/json' };
  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  if (req.method !== 'POST') return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405, headers });

  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers });

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: { user }, error: authErr } = await userClient.auth.getUser();
  if (authErr || !user) return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers });

  const admin = createClient(supabaseUrl, serviceKey);

  // Rate limit: 10 answer submissions / minute / user
  const { data: allowed } = await admin.rpc('private.check_rate_limit', {
    p_bucket: `submit:${user.id}`,
    p_max_requests: 10,
    p_window_seconds: 60,
  });
  if (allowed === false) {
    return new Response(JSON.stringify({ error: 'rate_limited' }), { status: 429, headers });
  }

  const body = await req.json();
  const { instanceId, questionId, rawWord = '', contentLocale = 'en', idempotencyKey } = body;
  if (!instanceId || !questionId || !idempotencyKey) {
    return new Response(JSON.stringify({ error: 'invalid_payload' }), { status: 400, headers });
  }

  // Verify challenge instance is open
  const { data: instance } = await admin
    .from('challenge_instances')
    .select('id, status, closes_at')
    .eq('id', instanceId)
    .single();
  if (!instance || instance.status !== 'open' || new Date(instance.closes_at).getTime() < Date.now()) {
    return new Response(JSON.stringify({ error: 'challenge_closed' }), { status: 403, headers });
  }

  // Load question rules
  const { data: question } = await admin
    .from('questions')
    .select('id, allow_hyphen, allow_apostrophe, accent_fold')
    .eq('id', questionId)
    .single();
  if (!question) {
    return new Response(JSON.stringify({ error: 'question_not_found' }), { status: 404, headers });
  }

  const validated =
    rawWord === ''
      ? { valid: true, normalized: '' }
      : validateAndNormalizeWord(
          String(rawWord),
          question.allow_hyphen,
          question.allow_apostrophe,
          question.accent_fold
        );

  if (!validated.valid) {
    return new Response(JSON.stringify({ error: validated.error }), { status: 422, headers });
  }

  // Upsert session (1 official attempt per user per challenge)
  const { data: session } = await admin
    .from('game_sessions')
    .upsert(
      { instance_id: instanceId, user_id: user.id, content_locale: contentLocale },
      { onConflict: 'instance_id,user_id', ignoreDuplicates: true }
    )
    .select('id, status')
    .single();

  if (!session || session.status !== 'active') {
    return new Response(JSON.stringify({ error: 'session_locked' }), { status: 409, headers });
  }

  // Idempotent insert: never overwrite existing submission for this question
  const { error: insertErr } = await admin.from('submissions').upsert(
    {
      session_id: session.id,
      instance_id: instanceId,
      question_id: questionId,
      user_id: user.id,
      content_locale: contentLocale,
      raw_word: String(rawWord).trim().slice(0, 60),
      normalized_word: validated.normalized,
      idempotency_key: idempotencyKey,
    },
    { onConflict: 'idempotency_key', ignoreDuplicates: true }
  );

  if (insertErr) {
    return new Response(JSON.stringify({ error: 'submission_conflict' }), { status: 409, headers });
  }

  // Return provisional receipt only (never expose rarity or other answers before close)
  return new Response(
    JSON.stringify({ accepted_for_scoring: true, questionId }),
    { status: 200, headers }
  );
});
