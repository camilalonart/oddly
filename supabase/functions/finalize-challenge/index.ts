import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const FORMULA_VERSION = 'log-rarity-v1';
const MIN_SAMPLE = 5;

function scoreLogRarity(groupCount: number, validTotal: number, isValid: boolean) {
  if (!isValid || groupCount <= 0 || validTotal <= 0) return { points: 0, isProvisional: validTotal < MIN_SAMPLE };
  const isProvisional = validTotal < MIN_SAMPLE;
  if (validTotal === 1) return { points: 50, isProvisional: true };
  const rarity = Math.log(validTotal / groupCount) / Math.log(validTotal);
  const raw = Math.round(20 + 80 * rarity);
  return {
    points: isProvisional ? Math.min(raw, 60) : Math.max(20, Math.min(100, raw)),
    isProvisional,
  };
}

/**
 * Scheduled/Admin-only finalization function.
 * Scores a closed challenge instance atomically, idempotently, and independently per question.
 * Requires Authorization: Bearer <FINALIZE_CRON_SECRET>.
 */
Deno.serve(async (req) => {
  const headers = { 'Content-Type': 'application/json' };
  const secret = Deno.env.get('FINALIZE_CRON_SECRET');
  if (!secret || req.headers.get('Authorization') !== `Bearer ${secret}`) {
    return new Response(JSON.stringify({ error: 'forbidden' }), { status: 403, headers });
  }

  const { instanceId } = await req.json();
  if (!instanceId) return new Response(JSON.stringify({ error: 'missing_instance_id' }), { status: 400, headers });

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );

  // Mark scoring state
  await admin.from('challenge_instances').update({ status: 'scoring' }).eq('id', instanceId);

  const { data: submissions } = await admin
    .from('submissions')
    .select('question_id, user_id, content_locale, normalized_word')
    .eq('instance_id', instanceId);

  if (!submissions || submissions.length === 0) {
    await admin.from('challenge_instances').update({ status: 'provisional' }).eq('id', instanceId);
    return new Response(JSON.stringify({ status: 'no_submissions' }), { status: 200, headers });
  }

  // Group submissions by question
  const byQuestion = new Map<string, typeof submissions>();
  for (const s of submissions) {
    const arr = byQuestion.get(s.question_id) ?? [];
    arr.push(s);
    byQuestion.set(s.question_id, arr);
  }

  const userTotals = new Map<string, number>();
  let anyProvisional = false;
  let totalValidCount = 0;
  const resultRows: Array<Record<string, unknown>> = [];

  for (const [questionId, rows] of byQuestion.entries()) {
    const { data: rules } = await admin
      .schema('private')
      .from('question_validation_rules')
      .select('locale, accepted_concepts, exclusions')
      .eq('question_id', questionId);

    const ruleMap = new Map<string, Record<string, string>>();
    for (const r of rules ?? []) {
      ruleMap.set(r.locale, r.accepted_concepts as Record<string, string>);
    }

    // Count valid concept groups within this question + challenge
    const groupCounts = new Map<string, number>();
    const evaluated = rows.map((sub) => {
      const concepts = ruleMap.get(sub.content_locale) ?? {};
      const conceptId = sub.normalized_word ? concepts[sub.normalized_word] ?? null : null;
      const isValid = Boolean(conceptId);
      if (isValid && conceptId) {
        groupCounts.set(conceptId, (groupCounts.get(conceptId) ?? 0) + 1);
      }
      return { sub, conceptId, isValid };
    });

    const validTotal = Array.from(groupCounts.values()).reduce((a, b) => a + b, 0);
    totalValidCount += validTotal;

    for (const ev of evaluated) {
      const groupCount = ev.conceptId ? groupCounts.get(ev.conceptId) ?? 0 : 0;
      const scored = scoreLogRarity(groupCount, validTotal, ev.isValid);
      if (scored.isProvisional) anyProvisional = true;
      userTotals.set(ev.sub.user_id, (userTotals.get(ev.sub.user_id) ?? 0) + scored.points);
      resultRows.push({
        instance_id: instanceId,
        question_id: questionId,
        user_id: ev.sub.user_id,
        is_valid: ev.isValid,
        group_key: ev.conceptId,
        group_count: groupCount,
        valid_total: validTotal,
        points: scored.points,
        is_provisional: scored.isProvisional,
      });
    }
  }

  await admin.from('question_results').upsert(resultRows, { onConflict: 'instance_id,question_id,user_id' });

  // Build ranked leaderboard
  const userIds = Array.from(userTotals.keys());
  const { data: profiles } = await admin.from('profiles').select('id, username').in('id', userIds);
  const nameMap = new Map((profiles ?? []).map((p) => [p.id, p.username]));

  const sorted = Array.from(userTotals.entries())
    .map(([userId, totalScore]) => ({ userId, username: nameMap.get(userId) ?? 'Player', totalScore }))
    .sort((a, b) => b.totalScore - a.totalScore);

  const lbRows = sorted.map((row, idx) => ({
    instance_id: instanceId,
    user_id: row.userId,
    username: row.username,
    total_score: row.totalScore,
    rank: idx + 1,
    is_provisional: anyProvisional,
  }));

  await admin.from('leaderboards').upsert(lbRows, { onConflict: 'instance_id,user_id' });
  const finalStatus = anyProvisional ? 'provisional' : 'finalized';
  await admin.from('challenge_instances').update({ status: finalStatus }).eq('id', instanceId);

  await admin.schema('private').from('scoring_audit_log').insert({
    instance_id: instanceId,
    formula_version: FORMULA_VERSION,
    participant_count: userIds.length,
    valid_submission_count: totalValidCount,
    status: finalStatus,
  });

  return new Response(
    JSON.stringify({ status: finalStatus, participants: userIds.length, validSubmissions: totalValidCount }),
    { status: 200, headers }
  );
});
