import { getDemoChallenges, getTodayUtcDate } from '../data/demoChallenges';
import { calculateRarityScore } from '../lib/rarity';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AnswerSubmission,
  ChallengeDetail,
  ChallengeSession,
  ChallengeSummary,
  FriendRecord,
  GroupRecord,
  LeaderboardEntry,
  Locale,
  QuestionResult,
  UserProfile,
} from '../types/game';

const PROFILE_KEY = 'oddly:profile';
const SESSIONS_KEY = 'oddly:sessions';
const FRIENDS_KEY = 'oddly:friends';
const GROUPS_KEY = 'oddly:groups';

function makeInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'ODD-';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Ensures a guest profile exists locally (or via Supabase anonymous auth when configured).
 */
export async function getOrCreateProfile(
  interfaceLocale: Locale,
  contentLocale: Locale
): Promise<UserProfile> {
  if (isSupabaseConfigured && supabase) {
    const { data: sessionData } = await supabase.auth.getSession();
    let user = sessionData.session?.user;
    if (!user) {
      const { data: anonData } = await supabase.auth.signInAnonymously();
      user = anonData.user ?? undefined;
    }
    if (user) {
      const { data: row } = await supabase
        .from('profiles')
        .select('id, username, invite_code, is_guest, interface_locale, content_locale')
        .eq('id', user.id)
        .maybeSingle();

      const { data: streak } = await supabase
        .from('streaks')
        .select('current_streak, longest_streak, last_daily_date')
        .eq('user_id', user.id)
        .maybeSingle();

      if (row) {
        return {
          id: row.id,
          username: row.username,
          inviteCode: row.invite_code,
          isGuest: row.is_guest,
          interfaceLocale: row.interface_locale,
          contentLocale: row.content_locale,
          currentStreak: streak?.current_streak ?? 0,
          longestStreak: streak?.longest_streak ?? 0,
          lastDailyDate: streak?.last_daily_date ?? null,
        };
      }
    }
  }

  const existing = readJson<UserProfile | null>(PROFILE_KEY, null);
  if (existing) {
    return existing;
  }

  const created: UserProfile = {
    id: `guest-${crypto.randomUUID()}`,
    username: `Wanderer-${Math.floor(100 + Math.random() * 899)}`,
    inviteCode: makeInviteCode(),
    isGuest: true,
    interfaceLocale,
    contentLocale,
    currentStreak: 0,
    longestStreak: 0,
    lastDailyDate: null,
  };
  writeJson(PROFILE_KEY, created);
  return created;
}

export async function updateProfile(patch: Partial<Pick<UserProfile, 'username' | 'interfaceLocale' | 'contentLocale'>>): Promise<UserProfile> {
  if (isSupabaseConfigured && supabase) {
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;
    if (userId) {
      await supabase
        .from('profiles')
        .update({
          ...(patch.username ? { username: patch.username } : {}),
          ...(patch.interfaceLocale ? { interface_locale: patch.interfaceLocale } : {}),
          ...(patch.contentLocale ? { content_locale: patch.contentLocale } : {}),
        })
        .eq('id', userId);
    }
  }

  const current = readJson<UserProfile | null>(PROFILE_KEY, null);
  const updated: UserProfile = {
    id: current?.id ?? `guest-${crypto.randomUUID()}`,
    username: patch.username ?? current?.username ?? 'Wanderer',
    inviteCode: current?.inviteCode ?? makeInviteCode(),
    isGuest: current?.isGuest ?? true,
    interfaceLocale: patch.interfaceLocale ?? current?.interfaceLocale ?? 'en',
    contentLocale: patch.contentLocale ?? current?.contentLocale ?? 'en',
    currentStreak: current?.currentStreak ?? 0,
    longestStreak: current?.longestStreak ?? 0,
    lastDailyDate: current?.lastDailyDate ?? null,
  };
  writeJson(PROFILE_KEY, updated);
  return updated;
}

export function listChallenges(): ChallengeSummary[] {
  return getDemoChallenges().map(({ questions: _q, ...summary }) => summary);
}

export function getChallengeByInstanceId(instanceId: string): ChallengeDetail | undefined {
  const all = getDemoChallenges();
  if (instanceId === 'daily') {
    return all.find((c) => c.type === 'daily_general');
  }
  return all.find((c) => c.instanceId === instanceId || c.slug === instanceId);
}

export function getSession(instanceId: string): ChallengeSession | null {
  const resolved = getChallengeByInstanceId(instanceId);
  const key = resolved?.instanceId ?? instanceId;
  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  return sessions[key] ?? null;
}

export function listSessions(): ChallengeSession[] {
  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  return Object.values(sessions).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

export function startOrResumeSession(challenge: ChallengeDetail): ChallengeSession {
  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  const existing = sessions[challenge.instanceId];
  if (existing) return existing;

  const created: ChallengeSession = {
    sessionId: `sess-${crypto.randomUUID()}`,
    instanceId: challenge.instanceId,
    challengeTitle: challenge.title,
    challengeType: challenge.type,
    editionDate: challenge.editionDate,
    status: 'active',
    scoringStatus: 'pending',
    startedAt: new Date().toISOString(),
    submissions: {},
  };
  sessions[challenge.instanceId] = created;
  writeJson(SESSIONS_KEY, sessions);
  return created;
}

export async function submitAnswer(
  challenge: ChallengeDetail,
  submission: AnswerSubmission
): Promise<ChallengeSession> {
  if (isSupabaseConfigured && supabase) {
    // Authoritative server submission via Edge Function when Supabase is connected
    await supabase.functions.invoke('submit-answer', {
      body: {
        instanceId: challenge.instanceId,
        questionId: submission.questionId,
        rawWord: submission.rawWord,
        contentLocale: submission.contentLocale,
        idempotencyKey: submission.idempotencyKey,
      },
    });
  }

  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  const current = sessions[challenge.instanceId] ?? startOrResumeSession(challenge);
  if (current.status === 'finished') return current;

  // Idempotent write: never overwrite an already locked question submission
  if (!current.submissions[submission.questionId]) {
    current.submissions[submission.questionId] = submission;
    sessions[challenge.instanceId] = current;
    writeJson(SESSIONS_KEY, sessions);
  }
  return current;
}

/**
 * Seals the session. In local preview mode (before Supabase is linked), computes
 * deterministic provisional preview scores so the owner can inspect the full results UX.
 * In production, scoring happens strictly server-side after challenge close.
 */
export async function finishSession(challenge: ChallengeDetail): Promise<ChallengeSession> {
  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  const current = sessions[challenge.instanceId] ?? startOrResumeSession(challenge);

  if (isSupabaseConfigured && supabase) {
    await supabase.functions.invoke('finish-session', {
      body: { instanceId: challenge.instanceId, sessionId: current.sessionId },
    });
    current.status = 'finished';
    current.scoringStatus = 'pending';
    current.finishedAt = new Date().toISOString();
    sessions[challenge.instanceId] = current;
    writeJson(SESSIONS_KEY, sessions);
    return current;
  }

  if (current.status === 'finished' && current.results) {
    return current;
  }

  // Deterministic preview calculation (clearly labeled provisional in the UI)
  const validTotal = 42;
  const results: QuestionResult[] = challenge.questions.map((q) => {
    const sub = current.submissions[q.id];
    if (!sub || !sub.normalizedWord) {
      return {
        questionId: q.id,
        prompt: q.prompt,
        rawWord: '—',
        normalizedWord: '',
        isValid: false,
        groupCount: 0,
        validTotal,
        points: 0,
        rarityTier: 'invalid',
      };
    }
    const seed = hashString(`${q.id}:${sub.normalizedWord}`);
    const simulatedGroupCount = 1 + (seed % 18);
    const scored = calculateRarityScore(simulatedGroupCount, validTotal, true);
    return {
      questionId: q.id,
      prompt: q.prompt,
      rawWord: sub.rawWord,
      normalizedWord: sub.normalizedWord,
      isValid: true,
      groupCount: simulatedGroupCount,
      validTotal,
      points: scored.points,
      rarityTier: scored.tier,
    };
  });

  current.status = 'finished';
  current.scoringStatus = 'provisional';
  current.finishedAt = new Date().toISOString();
  current.results = results;
  current.totalScore = results.reduce((sum, r) => sum + r.points, 0);
  sessions[challenge.instanceId] = current;
  writeJson(SESSIONS_KEY, sessions);

  // Update Daily General streak locally
  if (challenge.type === 'daily_general') {
    const profile = readJson<UserProfile | null>(PROFILE_KEY, null);
    if (profile) {
      const today = getTodayUtcDate();
      if (profile.lastDailyDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const nextStreak = profile.lastDailyDate === yesterday ? profile.currentStreak + 1 : 1;
        profile.currentStreak = nextStreak;
        profile.longestStreak = Math.max(profile.longestStreak, nextStreak);
        profile.lastDailyDate = today;
        writeJson(PROFILE_KEY, profile);
      }
    }
  }

  return current;
}

export function getLeaderboard(instanceId: string, currentUser: UserProfile | null): LeaderboardEntry[] {
  const session = getSession(instanceId);
  const sample: LeaderboardEntry[] = [
    { rank: 1, userId: 'u-1', username: 'Pinecone', totalScore: 812, isProvisional: true },
    { rank: 2, userId: 'u-2', username: 'Cloudberry', totalScore: 764, isProvisional: true },
    { rank: 3, userId: 'u-3', username: 'OrigamiFox', totalScore: 718, isProvisional: true },
    { rank: 4, userId: 'u-4', username: 'Terracotta', totalScore: 682, isProvisional: true },
  ];

  if (session && typeof session.totalScore === 'number' && currentUser) {
    sample.push({
      rank: 0,
      userId: currentUser.id,
      username: currentUser.username,
      totalScore: session.totalScore,
      isProvisional: session.scoringStatus !== 'finalized',
      isCurrentUser: true,
    });
  }

  return sample
    .sort((a, b) => b.totalScore - a.totalScore)
    .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
}

export function listFriends(): FriendRecord[] {
  return readJson<FriendRecord[]>(FRIENDS_KEY, []);
}

export function addFriendByCode(code: string): FriendRecord {
  const cleaned = code.trim().toUpperCase();
  const friends = listFriends();
  const existing = friends.find((f) => f.id === cleaned);
  if (existing) return existing;

  const created: FriendRecord = {
    id: cleaned,
    username: `Player-${cleaned.slice(-3)}`,
    streak: 1 + (hashString(cleaned) % 9),
    lastDailyScore: 540 + (hashString(cleaned + 's') % 260),
    status: 'accepted',
  };
  friends.unshift(created);
  writeJson(FRIENDS_KEY, friends);
  return created;
}

export function listGroups(): GroupRecord[] {
  return readJson<GroupRecord[]>(GROUPS_KEY, []);
}

export function createGroup(name: string): GroupRecord {
  const groups = listGroups();
  const created: GroupRecord = {
    id: `grp-${crypto.randomUUID()}`,
    name: name.trim(),
    inviteCode: makeInviteCode().replace('ODD-', 'GRP-'),
    memberCount: 1,
    rankPosition: 1,
  };
  groups.unshift(created);
  writeJson(GROUPS_KEY, groups);
  return created;
}
