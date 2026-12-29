export type Locale = 'en' | 'es';

export type ChallengeType =
  | 'daily_general'
  | 'daily_category'
  | 'daily_subcategory'
  | 'explore';

export type ChallengeStatus = 'scheduled' | 'open' | 'scoring' | 'finalized' | 'provisional';

export type QuestionArchetype =
  | 'everyday_associations'
  | 'general_knowledge'
  | 'unexpected_connections'
  | 'nature_science'
  | 'cultural_knowledge'
  | 'creative_thinking'
  | 'specific_constraints'
  | 'pop_culture';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface Subcategory {
  id: string;
  slug: string;
  name: LocalizedText;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  accent: 'moss' | 'skycraft' | 'ochre' | 'terracotta' | 'violetcraft';
  subcategories: Subcategory[];
}

export interface PublicQuestion {
  id: string;
  position: number;
  categorySlug: string;
  subcategorySlug?: string;
  archetype: QuestionArchetype;
  prompt: LocalizedText;
  clue?: LocalizedText;
  timeLimitSec: number;
  allowHyphen?: boolean;
  allowApostrophe?: boolean;
}

export interface ChallengeSummary {
  id: string;
  instanceId: string;
  slug: string;
  type: ChallengeType;
  categorySlug?: string;
  subcategorySlug?: string;
  editionDate: string | null; // YYYY-MM-DD UTC or null for evergreen Explore
  title: LocalizedText;
  description: LocalizedText;
  status: ChallengeStatus;
  opensAt: string;
  closesAt: string;
  questionCount: number;
  playerCount?: number;
}

export interface ChallengeDetail extends ChallengeSummary {
  questions: PublicQuestion[];
}

export interface AnswerSubmission {
  questionId: string;
  rawWord: string;
  normalizedWord: string;
  idempotencyKey: string;
  submittedAt: string;
  contentLocale: Locale;
}

export interface QuestionResult {
  questionId: string;
  prompt: LocalizedText;
  rawWord: string;
  normalizedWord: string;
  isValid: boolean;
  groupCount: number;
  validTotal: number;
  points: number;
  rarityTier: 'invalid' | 'common' | 'mid' | 'uncommon' | 'rare';
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  totalScore: number;
  isProvisional: boolean;
  isCurrentUser?: boolean;
}

export interface ChallengeSession {
  sessionId: string;
  instanceId: string;
  challengeTitle: LocalizedText;
  challengeType: ChallengeType;
  editionDate: string | null;
  status: 'active' | 'finished';
  scoringStatus: 'pending' | 'provisional' | 'finalized';
  startedAt: string;
  finishedAt?: string;
  submissions: Record<string, AnswerSubmission>;
  totalScore?: number;
  results?: QuestionResult[];
}

export interface UserProfile {
  id: string;
  username: string;
  inviteCode: string;
  isGuest: boolean;
  interfaceLocale: Locale;
  contentLocale: Locale;
  currentStreak: number;
  longestStreak: number;
  lastDailyDate: string | null;
}

export interface FriendRecord {
  id: string;
  username: string;
  streak: number;
  lastDailyScore: number | null;
  status: 'accepted' | 'pending';
}

export interface GroupRecord {
  id: string;
  name: string;
  inviteCode: string;
  memberCount: number;
  rankPosition: number;
}
