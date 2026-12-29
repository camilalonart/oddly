import { getCuratedCategoryQuestions } from '../data/curatedQuestions';
import { getDemoChallenges, getTodayUtcDate, getUtcDayBounds } from '../data/demoChallenges';
import { getCategoryBySlug, getSubcategoryBySlug } from '../data/taxonomy';
import { calculateRarityScore } from '../lib/rarity';
import { checkWordSemantically } from '../lib/semanticCheck';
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
  PublicQuestion,
  QuestionResult,
  UserProfile,
} from '../types/game';

const PROFILE_KEY = 'oddly:profile';
const SESSIONS_KEY = 'oddly:sessions';
const FRIENDS_KEY = 'oddly:friends';
const GROUPS_KEY = 'oddly:groups';
const LOCAL_AUTH_KEY = 'oddly:auth_email';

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
 * Computes an instant deterministic rarity evaluation for a single word.
 * Uses the exact same log-rarity-v1 formula used on finalization.
 */
/**
 * Evaluates a word honestly without fake hashes or letter heuristics.
 * Real crowd frequency always comes from Supabase's submit-answer Edge Function.
 */
export function evaluateInstantAnswer(
  question: PublicQuestion,
  rawWord: string,
  normalizedWord: string
): QuestionResult {
  const semantic = checkWordSemantically(normalizedWord, question.categorySlug);
  if (!semantic.isValid) {
    return {
      questionId: question.id,
      prompt: question.prompt,
      rawWord: rawWord.trim() || '—',
      normalizedWord,
      isValid: false,
      groupCount: 0,
      validTotal: 0,
      points: 0,
      rarityTier: 'invalid',
    };
  }
  const scored = calculateRarityScore(1, 1, true);
  return {
    questionId: question.id,
    prompt: question.prompt,
    rawWord: rawWord.trim(),
    normalizedWord,
    isValid: true,
    groupCount: 1,
    validTotal: 1,
    points: scored.points,
    rarityTier: scored.tier,
  };
}

/**
 * Ensures a guest or authenticated profile exists.
 */
export async function getOrCreateProfile(
  interfaceLocale: Locale,
  contentLocale: Locale
): Promise<UserProfile> {
  if (isSupabaseConfigured && supabase) {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;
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
      return {
        id: user.id,
        username: user.email?.split('@')[0] ?? 'Player',
        inviteCode: makeInviteCode(),
        isGuest: user.is_anonymous ?? false,
        interfaceLocale,
        contentLocale,
        currentStreak: 0,
        longestStreak: 0,
        lastDailyDate: null,
      };
    }
  }

  const existing = readJson<UserProfile | null>(PROFILE_KEY, null);
  if (existing) return existing;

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

export function getSavedAccountEmail(): string | null {
  try {
    return localStorage.getItem(LOCAL_AUTH_KEY);
  } catch {
    return null;
  }
}

export async function signInWithProvider(
  provider: 'google' | 'facebook'
): Promise<{ ok: boolean; error?: string }> {
  const redirectTo =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://www.camilalonart.com/games/oddly/';

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo },
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  // Local preview mode fallback
  const existing = readJson<UserProfile | null>(PROFILE_KEY, null);
  const label = provider === 'google' ? 'GooglePlayer' : 'FBPlayer';
  const updated: UserProfile = {
    id: existing?.id ?? `local-${crypto.randomUUID()}`,
    username: existing?.username ?? label,
    inviteCode: existing?.inviteCode ?? makeInviteCode(),
    isGuest: false,
    interfaceLocale: existing?.interfaceLocale ?? 'en',
    contentLocale: existing?.contentLocale ?? 'en',
    currentStreak: existing?.currentStreak ?? 0,
    longestStreak: existing?.longestStreak ?? 0,
    lastDailyDate: existing?.lastDailyDate ?? null,
  };
  writeJson(PROFILE_KEY, updated);
  try {
    localStorage.setItem(LOCAL_AUTH_KEY, `${provider}@preview.local`);
  } catch {
    // ignore
  }
  return { ok: true };
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { ok: false, error: error.message };
    try {
      localStorage.setItem(LOCAL_AUTH_KEY, email);
    } catch {
      // ignore
    }
    return { ok: true };
  }

  // Local preview mode fallback
  const existing = readJson<UserProfile | null>(PROFILE_KEY, null);
  const updated: UserProfile = {
    id: existing?.id ?? `local-${crypto.randomUUID()}`,
    username: email.split('@')[0] || existing?.username || 'Player',
    inviteCode: existing?.inviteCode ?? makeInviteCode(),
    isGuest: false,
    interfaceLocale: existing?.interfaceLocale ?? 'en',
    contentLocale: existing?.contentLocale ?? 'en',
    currentStreak: existing?.currentStreak ?? 0,
    longestStreak: existing?.longestStreak ?? 0,
    lastDailyDate: existing?.lastDailyDate ?? null,
  };
  writeJson(PROFILE_KEY, updated);
  try {
    localStorage.setItem(LOCAL_AUTH_KEY, email);
  } catch {
    // ignore
  }
  return { ok: true };
}

export async function signUpWithEmail(
  email: string,
  password: string,
  username: string
): Promise<{ ok: boolean; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } },
    });
    if (error) return { ok: false, error: error.message };
    try {
      localStorage.setItem(LOCAL_AUTH_KEY, email);
    } catch {
      // ignore
    }
    return { ok: true };
  }

  return signInWithEmail(email, password);
}

export async function signOutAccount(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
  try {
    localStorage.removeItem(LOCAL_AUTH_KEY);
  } catch {
    // ignore
  }
  const existing = readJson<UserProfile | null>(PROFILE_KEY, null);
  if (existing) {
    existing.isGuest = true;
    writeJson(PROFILE_KEY, existing);
  }
}

export async function updateProfile(
  patch: Partial<Pick<UserProfile, 'username' | 'interfaceLocale' | 'contentLocale'>>
): Promise<UserProfile> {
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

/**
 * Generates a playable 10-question themed challenge for ANY category or subcategory slug.
 */
function buildDynamicTopicChallenge(categorySlug: string, subcategorySlug?: string): ChallengeDetail | undefined {
  const cat = getCategoryBySlug(categorySlug);
  if (!cat) return undefined;
  const sub = subcategorySlug ? getSubcategoryBySlug(categorySlug, subcategorySlug) : undefined;
  const topicEn = sub ? sub.name.en : cat.name.en;
  const topicEs = sub ? sub.name.es : cat.name.es;
  const today = getTodayUtcDate();
  const bounds = getUtcDayBounds(today);

  const key = sub ? `cat-${cat.slug}--${sub.slug}` : `cat-${cat.slug}`;
  return {
    id: `ch-${key}`,
    instanceId: key,
    slug: key,
    type: 'explore',
    categorySlug: cat.slug,
    subcategorySlug: sub?.slug,
    editionDate: null,
    title: { en: topicEn, es: topicEs },
    description: {
      en: `10 one-word questions about ${topicEn}.`,
      es: `10 preguntas de una palabra sobre ${topicEs}.`,
    },
    status: 'open',
    ...bounds,
    questionCount: 10,
    playerCount: 18 + (hashString(key) % 90),
    questions: getCuratedCategoryQuestions(cat.slug, sub?.slug),
  };
}

export function getChallengeByInstanceId(instanceId: string): ChallengeDetail | undefined {
  const all = getDemoChallenges();
  if (instanceId === 'daily') {
    return all.find((c) => c.type === 'daily_general');
  }
  const found = all.find((c) => c.instanceId === instanceId || c.slug === instanceId);
  if (found) return found;

  // Dynamic category/subcategory support: cat-<category> or cat-<category>--<subcategory>
  if (instanceId.startsWith('cat-')) {
    const raw = instanceId.slice(4);
    const [catSlug, subSlug] = raw.split('--');
    return buildDynamicTopicChallenge(catSlug, subSlug);
  }
  return undefined;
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
    results: [],
    totalScore: 0,
  };
  sessions[challenge.instanceId] = created;
  writeJson(SESSIONS_KEY, sessions);
  return created;
}

export async function submitAnswer(
  challenge: ChallengeDetail,
  submission: AnswerSubmission
): Promise<{ session: ChallengeSession; result: QuestionResult }> {
  const question = challenge.questions.find((q) => q.id === submission.questionId) ?? challenge.questions[0];
  let evaluated = evaluateInstantAnswer(question, submission.rawWord, submission.normalizedWord);

  if (isSupabaseConfigured && supabase && evaluated.isValid) {
    try {
      // Ensure silent anonymous session (zero login UI required)
      const { data: authData } = await supabase.auth.getSession();
      if (!authData.session) {
        await supabase.auth.signInAnonymously();
      }
      const { data, error } = await supabase.functions.invoke<{
        accepted_for_scoring: boolean;
        isValid: boolean;
        groupCount: number;
        validTotal: number;
        points: number;
        tier: QuestionResult['rarityTier'];
      }>('submit-answer', {
        body: {
          instanceId: challenge.instanceId,
          questionId: submission.questionId,
          rawWord: submission.rawWord,
          contentLocale: submission.contentLocale,
          idempotencyKey: submission.idempotencyKey,
        },
      });
      if (!error && data && data.accepted_for_scoring) {
        evaluated = {
          questionId: question.id,
          prompt: question.prompt,
          rawWord: submission.rawWord.trim() || '—',
          normalizedWord: submission.normalizedWord,
          isValid: data.isValid,
          groupCount: data.groupCount,
          validTotal: data.validTotal,
          points: data.points,
          rarityTier: data.tier,
        };
      }
    } catch {
      // Keep graceful local fallback when offline or function not deployed yet
    }
  }

  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  const current = sessions[challenge.instanceId] ?? startOrResumeSession(challenge);
  if (current.status === 'finished') {
    return { session: current, result: evaluated };
  }

  if (!current.submissions[submission.questionId]) {
    current.submissions[submission.questionId] = submission;
    const prevResults = current.results ?? [];
    const nextResults = [...prevResults.filter((r) => r.questionId !== submission.questionId), evaluated];
    current.results = nextResults;
    current.totalScore = nextResults.reduce((sum, r) => sum + r.points, 0);
    sessions[challenge.instanceId] = current;
    writeJson(SESSIONS_KEY, sessions);
  }
  return { session: current, result: evaluated };
}

export async function finishSession(challenge: ChallengeDetail): Promise<ChallengeSession> {
  const sessions = readJson<Record<string, ChallengeSession>>(SESSIONS_KEY, {});
  const current = sessions[challenge.instanceId] ?? startOrResumeSession(challenge);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.functions.invoke('finish-session', {
        body: { instanceId: challenge.instanceId, sessionId: current.sessionId },
      });
    } catch {
      // Ignore if edge function isn't deployed yet
    }
  }

  const results: QuestionResult[] = challenge.questions.map((q) => {
    const existing = current.results?.find((r) => r.questionId === q.id);
    if (existing) return existing;
    const sub = current.submissions[q.id];
    return evaluateInstantAnswer(q, sub?.rawWord ?? '', sub?.normalizedWord ?? '');
  });

  current.status = 'finished';
  current.scoringStatus = 'provisional';
  current.finishedAt = new Date().toISOString();
  current.results = results;
  current.totalScore = results.reduce((sum, r) => sum + r.points, 0);
  sessions[challenge.instanceId] = current;
  writeJson(SESSIONS_KEY, sessions);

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
