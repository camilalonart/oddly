import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Send, Sparkles, Trophy } from 'lucide-react';
import { RarityReveal } from '../components/RarityReveal';
import { DIORAMA_STAGES, SkyDiorama } from '../components/SkyDiorama';
import { WoodenBalloon } from '../components/WoodenBalloon';
import { useI18n } from '../i18n/I18nContext';
import { validateOneWord } from '../lib/oneWord';
import { playRarityChime, playSummitFanfare, playWoodClick } from '../lib/sound';
import {
  finishSession,
  getChallengeByInstanceId,
  startOrResumeSession,
  submitAnswer,
} from '../services/gameService';
import type { ChallengeSession, QuestionResult } from '../types/game';

export function PlayPage() {
  const { challengeId = 'daily' } = useParams();
  const navigate = useNavigate();
  const { t, interfaceLocale, contentLocale } = useI18n();

  const challenge = useMemo(() => getChallengeByInstanceId(challengeId), [challengeId]);
  const [session, setSession] = useState<ChallengeSession | null>(() =>
    challenge ? startOrResumeSession(challenge) : null
  );
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [revealResult, setRevealResult] = useState<QuestionResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!challenge) return;
    setSession(startOrResumeSession(challenge));
    setRevealResult(null);
  }, [challenge]);

  const answeredCount = useMemo(() => {
    if (!challenge || !session) return 0;
    return challenge.questions.filter((q) => Boolean(session.submissions[q.id])).length;
  }, [challenge, session]);

  const currentIndex = useMemo(() => {
    if (!challenge || !session) return 0;
    const nextIdx = challenge.questions.findIndex((q) => !session.submissions[q.id]);
    return nextIdx === -1 ? challenge.questions.length : nextIdx;
  }, [challenge, session]);

  const isComplete = Boolean(challenge && currentIndex >= challenge.questions.length && !revealResult);
  const currentQuestion =
    challenge && currentIndex < challenge.questions.length ? challenge.questions[currentIndex] : null;
  const currentQuestionId = currentQuestion?.id;
  const currentQuestionLimit = currentQuestion?.timeLimitSec ?? 25;
  const [secondsLeft, setSecondsLeft] = useState(currentQuestionLimit);

  const runningScore = session?.totalScore ?? 0;
  const runningAltitude = runningScore * 10;
  const dioramaStage = Math.min(10, Math.max(1, answeredCount + (revealResult ? 0 : 1)));
  const isDarkSky = Boolean(DIORAMA_STAGES[dioramaStage - 1]?.isDark);

  useEffect(() => {
    if (!currentQuestionId || revealResult) return;
    setSecondsLeft(currentQuestionLimit);
    setInput('');
    setError(null);
    inputRef.current?.focus();
  }, [currentQuestionId, currentQuestionLimit, revealResult]);

  const recordSubmission = useCallback(
    async (raw: string, normalized: string) => {
      if (!challenge || !currentQuestion || isSubmitting || revealResult) return;
      setIsSubmitting(true);
      playWoodClick();
      try {
        const { session: updated, result } = await submitAnswer(challenge, {
          questionId: currentQuestion.id,
          rawWord: raw,
          normalizedWord: normalized,
          idempotencyKey: crypto.randomUUID(),
          submittedAt: new Date().toISOString(),
          contentLocale,
        });
        setSession({ ...updated });
        setRevealResult(result);
        playRarityChime(result.rarityTier);
      } catch {
        setError(t.play.errors.submit_failed);
      } finally {
        setIsSubmitting(false);
      }
    },
    [challenge, currentQuestion, contentLocale, isSubmitting, revealResult, t.play.errors.submit_failed]
  );

  useEffect(() => {
    if (!currentQuestion || isComplete || session?.status === 'finished' || revealResult) return;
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
  }, [currentQuestion, isComplete, session?.status, revealResult, recordSubmission]);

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

  const handleContinueFromReveal = () => {
    playWoodClick();
    setRevealResult(null);
    if (answeredCount >= challenge.questions.length) {
      playSummitFanfare();
    }
  };

  const handleFinish = async () => {
    playWoodClick();
    setIsSubmitting(true);
    try {
      const sealed = await finishSession(challenge);
      navigate(`/results/${sealed.instanceId}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPct = Math.min(100, Math.round((answeredCount / challenge.questions.length) * 100));

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2.5">
      {/* Compact Game HUD */}
      <div className="flex items-center justify-between gap-2">
        <Link to="/" className="hud-btn" aria-label={t.common.back}>
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Link>

        <div className="clay-chip bg-ochre-100 border-ochre-300 text-clay-900">
          <Trophy className="w-3.5 h-3.5 text-ochre-600" aria-hidden="true" />
          <span className="font-display text-sm">{runningScore}</span>
          <span className="font-mono text-[11px] text-clay-600">· {runningAltitude}m</span>
        </div>

        {!isComplete && !revealResult ? (
          <div
            className={`clay-chip font-mono ${
              secondsLeft <= 6 ? 'bg-terracotta-100 border-terracotta-300 text-terracotta-600' : ''
            }`}
            aria-live="polite"
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {t.common.secondsShort(secondsLeft)}
          </div>
        ) : (
          <span className="w-11" aria-hidden="true" />
        )}
      </div>

      {/* Slim Altitude Progress Bar */}
      <div className="h-1.5 rounded-full bg-black/[0.06] overflow-hidden">
        <div
          className="h-full bg-[#1D1D1F] transition-all duration-700 rounded-full"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Full-Focus Vertical Diorama */}
      <SkyDiorama stage={dioramaStage} locale={interfaceLocale}>
        {isComplete || session.status === 'finished' ? (
          <div className="py-6 text-center space-y-5 animate-pop-in">
            <div className="flex justify-center">
              <WoodenBalloon className="w-28 h-32" boosting />
            </div>
            <div className="wood-plaque p-6 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-moss-100 border-2 border-moss-300 text-moss-700 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {runningScore} pts · {runningAltitude}m
              </div>
              <h1 className="text-3xl font-bold text-clay-900">{t.play.finishTitle}</h1>
              <button
                type="button"
                onClick={handleFinish}
                disabled={isSubmitting}
                className="clay-btn-primary w-full py-4 text-lg"
              >
                {t.play.finishButton}
              </button>
            </div>
          </div>
        ) : revealResult ? (
          <div className="py-2">
            <RarityReveal
              result={revealResult}
              runningScore={runningScore}
              onContinue={handleContinueFromReveal}
            />
          </div>
        ) : (
          currentQuestion && (
            <div className="flex-1 min-h-0 flex flex-col justify-evenly gap-3 py-1">
              {/* Floating Sculptural Balloon */}
              <div className="flex justify-center">
                <WoodenBalloon className="w-20 h-24 sm:w-24 sm:h-28 shrink-0" />
              </div>

              {/* Question floating directly over the sky — NO card wrapper */}
              <section className="space-y-4 px-1">
                <h1
                  className={`text-center text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-tight transition-colors duration-700 ${
                    isDarkSky
                      ? 'text-[#FAF8F4] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]'
                      : 'text-[#1D1D1F] drop-shadow-[0_1px_10px_rgba(255,255,255,0.55)]'
                  }`}
                >
                  {currentQuestion.prompt[contentLocale]}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="oddly-word-input" className="sr-only">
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
                      className={`w-full text-center bg-transparent border-0 border-b-2 rounded-none px-2 py-3 text-2xl font-semibold focus:outline-none transition-colors duration-300 ${
                        isDarkSky
                          ? 'text-[#FAF8F4] border-white/45 placeholder:text-white/45 focus:border-white'
                          : 'text-[#1D1D1F] border-[#1D1D1F]/30 placeholder:text-[#1D1D1F]/35 focus:border-[#1D1D1F]'
                      }`}
                    />
                    {error && (
                      <p
                        className={`mt-2 text-center text-xs font-semibold ${
                          isDarkSky ? 'text-[#FFD0BF]' : 'text-[#A84A2F]'
                        }`}
                        role="alert"
                      >
                        {error}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3.5 text-sm font-semibold rounded-2xl inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-45 ${
                      isDarkSky
                        ? 'bg-white/90 text-[#1D1D1F] hover:bg-white shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]'
                        : 'bg-[#1D1D1F] text-white hover:bg-[#313135] shadow-[0_12px_26px_-12px_rgba(29,29,31,0.5)]'
                    }`}
                  >
                    <Send className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    {isSubmitting ? t.play.submitting : t.play.submitWord}
                  </button>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => void recordSubmission('', '')}
                    className={`w-full text-center text-xs font-semibold py-1 transition-colors ${
                      isDarkSky
                        ? 'text-white/65 hover:text-white'
                        : 'text-[#1D1D1F]/55 hover:text-[#1D1D1F]'
                    }`}
                  >
                    {t.play.skipQuestion}
                  </button>
                </form>
              </section>
            </div>
          )
        )}
      </SkyDiorama>
    </div>
  );
}
