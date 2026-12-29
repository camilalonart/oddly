import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

Deno.serve(async (req) => {
  const headers = { 'Content-Type': 'application/json' };
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405, headers });
  }

  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers });

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: { user } } = await userClient.auth.getUser();
  if (!user) return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers });

  const { instanceId } = await req.json();
  if (!instanceId) {
    return new Response(JSON.stringify({ error: 'invalid_payload' }), { status: 400, headers });
  }

  const admin = createClient(supabaseUrl, serviceKey);
  const { data: updated, error } = await admin
    .from('game_sessions')
    .update({ status: 'finished', finished_at: new Date().toISOString() })
    .eq('instance_id', instanceId)
    .eq('user_id', user.id)
    .eq('status', 'active')
    .select('id, status, finished_at')
    .single();

  if (error || !updated) {
    return new Response(JSON.stringify({ error: 'already_finished' }), { status: 409, headers });
  }

  return new Response(JSON.stringify({ session: updated }), { status: 200, headers });
});
