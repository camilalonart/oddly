import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Send, Sparkles } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { validateOneWord } from '../lib/oneWord';
import {
  finishSession,
  getChallengeByInstanceId,
  startOrResumeSession,
  submitAnswer,
} from '../services/gameService';
import type { ChallengeSession } from '../types/game';

export function PlayPage() {
  const { challengeId = 'daily' } = useParams();
  const navigate = useNavigate();
  const { t, contentLocale } = useI18n();

  const challenge = useMemo(() => getChallengeByInstanceId(challengeId), [challengeId]);
  const [session, setSession] = useState<ChallengeSession | null>(() =>
    challenge ? startOrResumeSession(challenge) : null
  );
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!challenge) return;
    setSession(startOrResumeSession(challenge));
  }, [challenge]);

  const currentIndex = useMemo(() => {
    if (!challenge || !session) return 0;
    const nextIdx = challenge.questions.findIndex((q) => !session.submissions[q.id]);
    return nextIdx === -1 ? challenge.questions.length : nextIdx;
  }, [challenge, session]);

  const isComplete = Boolean(challenge && currentIndex >= challenge.questions.length);
  const currentQuestion = challenge && !isComplete ? challenge.questions[currentIndex] : null;
  const [secondsLeft, setSecondsLeft] = useState(currentQuestion?.timeLimitSec ?? 25);

  const currentQuestionId = currentQuestion?.id;
  const currentQuestionLimit = currentQuestion?.timeLimitSec ?? 25;

  useEffect(() => {
    if (!currentQuestionId) return;
    setSecondsLeft(currentQuestionLimit);
    setInput('');
    setError(null);
    inputRef.current?.focus();
  }, [currentQuestionId, currentQuestionLimit]);

  const recordSubmission = useCallback(
    async (raw: string, normalized: string) => {
      if (!challenge || !currentQuestion || isSubmitting) return;
      setIsSubmitting(true);
      try {
        const updated = await submitAnswer(challenge, {
          questionId: currentQuestion.id,
          rawWord: raw,
          normalizedWord: normalized,
          idempotencyKey: crypto.randomUUID(),
          submittedAt: new Date().toISOString(),
          contentLocale,
        });
        setSession({ ...updated });
        setReceipt(true);
        window.setTimeout(() => setReceipt(false), 900);
      } catch {
        setError(t.play.errors.submit_failed);
      } finally {
        setIsSubmitting(false);
      }
    },
    [challenge, currentQuestion, contentLocale, isSubmitting, t.play.errors.submit_failed]
  );

  // Per-question countdown timer
  useEffect(() => {
    if (!currentQuestion || isComplete || session?.status === 'finished') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void recordSubmission('', '');
          return currentQuestion.timeLimitSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [currentQuestion, isComplete, session?.status, recordSubmission]);

  if (!challenge || !session) {
    return (
      <div className="clay-card p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold">{t.common.errorTitle}</h1>
        <Link to="/" className="clay-btn-primary px-5 py-2.5">
          {t.common.back}
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;

    const result = validateOneWord(input, {
      allowHyphen: currentQuestion.allowHyphen,
      allowApostrophe: currentQuestion.allowApostrophe,
    });
    if (!result.valid && result.error) {
      setError(t.play.errors[result.error]);
      return;
    }

    setError(null);
    await recordSubmission(input.trim(), result.normalized);
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      const sealed = await finishSession(challenge);
      navigate(`/results/${sealed.instanceId}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPct = Math.min(100, Math.round((currentIndex / challenge.questions.length) * 100));

  if (isComplete || session.status === 'finished') {
    return (
      <div className="max-w-lg mx-auto clay-card p-8 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-moss-100 border-2 border-moss-300 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-moss-600" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold text-clay-900">{t.play.finishTitle}</h1>
        <p className="text-sm font-semibold text-clay-600 leading-relaxed">
          {t.play.finishSubtitle}
        </p>
        <button
          type="button"
          onClick={handleFinish}
          disabled={isSubmitting}
          className="clay-btn-primary w-full py-3.5 text-base"
        >
          {t.play.finishButton}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-extrabold text-clay-600 hover:text-clay-900"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {challenge.title[contentLocale]}
        </Link>
        <span
          className={`clay-chip font-mono ${
            secondsLeft <= 6 ? 'bg-terracotta-100 border-terracotta-300 text-terracotta-600' : ''
          }`}
          aria-live="polite"
        >
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          {t.common.secondsShort(secondsLeft)}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-extrabold text-clay-500">
          <span>{t.play.questionProgress(currentIndex + 1, challenge.questions.length)}</span>
          <span>{progressPct}%</span>
        </div>
        <div className="h-3 rounded-full bg-cream-200 border border-cream-300 overflow-hidden">
          <div
            className="h-full bg-moss-500 transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <section className="clay-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="clay-chip bg-violetcraft-100 border-violetcraft-300 text-violetcraft-500">
              {t.play.archetypes[currentQuestion.archetype]}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-clay-900 leading-snug">
            {currentQuestion.prompt[contentLocale]}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="oddly-word-input" className="block text-xs font-extrabold text-clay-500 mb-1.5 uppercase tracking-wider">
                {t.play.inputLabel}
              </label>
              <input
                ref={inputRef}
                id="oddly-word-input"
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={t.play.inputPlaceholder}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                enterKeyHint="send"
                maxLength={48}
                className="w-full rounded-pebble border-2 border-cream-300 bg-white px-4 py-4 text-xl font-bold text-clay-900 placeholder:text-clay-300 focus:border-moss-500 focus:outline-none focus:ring-4 focus:ring-moss-100 transition-all"
              />
              <p className="mt-1.5 text-xs font-semibold text-clay-500">{t.play.oneWordHint}</p>
              {error && (
                <p className="mt-2 text-sm font-bold text-terracotta-600" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="clay-btn-primary flex-1 py-3.5 text-base"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {isSubmitting ? t.play.submitting : t.play.submitWord}
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => void recordSubmission('', '')}
                className="clay-btn-secondary px-4 py-3.5 text-sm"
              >
                {t.play.skipQuestion}
              </button>
            </div>
          </form>

          {receipt && (
            <div className="flex items-center gap-2 text-xs font-bold text-moss-700" role="status">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              {t.play.receiptSaved}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
