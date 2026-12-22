import { useEffect, useMemo, useRef, useState } from 'react';
import {
  QUIZ_QUESTIONS,
  STYLE_PROFILES,
  evaluateAnswers,
  type LearningStyle,
} from '../domain/quiz';

export interface TrackingEventEntry {
  time: string;
  event: string;
  detail: string;
}

interface QuizFlowProps {
  initialQ1?: LearningStyle;
  onBackHome: () => void;
  onLogEvent: (event: string, detail: string) => void;
  trackingLog: TrackingEventEntry[];
}

type QuizPhase = 'questions' | 'lead' | 'result';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function QuizFlow({
  initialQ1,
  onBackHome,
  onLogEvent,
  trackingLog,
}: QuizFlowProps) {
  const [phase, setPhase] = useState<QuizPhase>('questions');
  const [currentIndex, setCurrentIndex] = useState<number>(initialQ1 ? 1 : 0);
  const [answers, setAnswers] = useState<Record<string, LearningStyle>>(() => {
    const initial: Record<string, LearningStyle> = initialQ1 ? { q1: initialQ1 } : {};
    return initial;
  });
  const [questionError, setQuestionError] = useState<string>('');

  const [leadName, setLeadName] = useState<string>('');
  const [leadEmail, setLeadEmail] = useState<string>('');
  const [touchedFields, setTouchedFields] = useState<{ name: boolean; email: boolean }>({
    name: false,
    email: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);
  const [pendingFocusField, setPendingFocusField] = useState<'name' | 'email' | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const leadHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const announceTimerRef = useRef<number | undefined>(undefined);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedForCurrent = answers[currentQuestion.id];

  const nameError = useMemo(() => {
    const trimmed = leadName.trim();
    if (!trimmed) return 'Masukkan nama lengkap kamu terlebih dahulu.';
    if (trimmed.length < 2) return 'Nama minimal terdiri dari 2 huruf.';
    return '';
  }, [leadName]);

  const emailError = useMemo(() => {
    const trimmed = leadEmail.trim();
    if (!trimmed) return 'Masukkan alamat email kamu terlebih dahulu.';
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Gunakan format email yang valid, misalnya nama@email.com.';
    }
    return '';
  }, [leadEmail]);

  const showNameError = (touchedFields.name || submitAttempted) && Boolean(nameError);
  const showEmailError = (touchedFields.email || submitAttempted) && Boolean(emailError);

  useEffect(() => {
    onLogEvent('ViewContent', 'Membuka halaman kuis BelajarPas (8 pertanyaan)');
    return () => {
      if (announceTimerRef.current) {
        window.clearTimeout(announceTimerRef.current);
      }
    };
  }, [onLogEvent]);

  useEffect(() => {
    if (phase === 'questions') {
      questionHeadingRef.current?.focus();
    } else if (phase === 'lead') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      leadHeadingRef.current?.focus();
    } else if (phase === 'result') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      resultHeadingRef.current?.focus();
    }
  }, [phase, currentIndex]);

  useEffect(() => {
    if (!pendingFocusField) return;
    if (pendingFocusField === 'name') {
      nameInputRef.current?.focus();
    } else if (pendingFocusField === 'email') {
      emailInputRef.current?.focus();
    }
    setPendingFocusField(null);
  }, [pendingFocusField]);

  const queueAnnouncement = (text: string) => {
    if (announceTimerRef.current) {
      window.clearTimeout(announceTimerRef.current);
    }
    setLiveAnnouncement('');
    announceTimerRef.current = window.setTimeout(() => {
      setLiveAnnouncement(text);
    }, 350);
  };

  const handleSelectOption = (style: LearningStyle) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: style }));
    setQuestionError('');
    setLiveAnnouncement('');
  };

  const handleNextQuestion = () => {
    if (!selectedForCurrent) {
      const message = 'Pilih salah satu jawaban sebelum melanjutkan ke pertanyaan berikutnya.';
      setQuestionError(message);
      queueAnnouncement(`Perhatian: ${message}`);
      return;
    }

    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setQuestionError('');
      setLiveAnnouncement('');
    } else {
      onLogEvent('ViewContent', 'Menyelesaikan 8 soal kuis, masuk ke form nama dan email');
      setPhase('lead');
      setQuestionError('');
      setLiveAnnouncement('');
    }
  };

  const handlePreviousQuestion = () => {
    setQuestionError('');
    setLiveAnnouncement('');
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (nameError) {
      setPendingFocusField('name');
      return;
    }
    if (emailError) {
      setPendingFocusField('email');
      return;
    }

    onLogEvent('Lead', 'Mengisi form nama dan email sebelum membuka hasil kuis (simulasi)');
    setPhase('result');
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setQuestionError('');
    setLeadName('');
    setLeadEmail('');
    setTouchedFields({ name: false, email: false });
    setSubmitAttempted(false);
    setPendingFocusField(null);
    setLiveAnnouncement('');
    setPhase('questions');
    onLogEvent('ViewContent', 'Mengulang kuis BelajarPas dari pertanyaan 1');
  };

  const evaluation = useMemo(() => evaluateAnswers(answers), [answers]);

  return (
    <section className="quiz-main" aria-label="Kuis gaya belajar BelajarPas">
      <div className="quiz-container">
        <div className="visually-hidden" aria-live="polite">
          {liveAnnouncement}
        </div>

        {phase === 'questions' && (
          <div className="quiz-card">
            <div className="progress-header">
              <div className="progress-row">
                <span>{currentQuestion.context}</span>
                <span className="counter-mono">
                  {String(currentQuestion.number).padStart(2, '0')} / {String(QUIZ_QUESTIONS.length).padStart(2, '0')}
                </span>
              </div>
              <progress
                className="quiz-progress"
                value={currentQuestion.number}
                max={QUIZ_QUESTIONS.length}
                aria-label={`Progres kuis: pertanyaan ${currentQuestion.number} dari ${QUIZ_QUESTIONS.length}`}
              />
            </div>

            <h1 ref={questionHeadingRef} tabIndex={-1} className="quiz-step-heading">
              Pertanyaan {currentQuestion.number} dari {QUIZ_QUESTIONS.length}
            </h1>

            <fieldset
              className="preview-fieldset"
              aria-describedby={questionError ? 'question-error' : undefined}
            >
              <legend className="question-title">{currentQuestion.prompt}</legend>
              <div className="option-stack">
                {currentQuestion.options.map((option) => (
                  <label key={option.id} className="radio-card" htmlFor={option.id}>
                    <input
                      id={option.id}
                      type="radio"
                      name={currentQuestion.id}
                      value={option.style}
                      checked={selectedForCurrent === option.style}
                      onChange={() => handleSelectOption(option.style)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {questionError && (
              <p id="question-error" className="error-msg is-visible">
                Perhatian: {questionError}
              </p>
            )}

            <div className="quiz-actions">
              <div>
                {currentIndex > 0 ? (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handlePreviousQuestion}
                  >
                    Sebelumnya
                  </button>
                ) : (
                  <button type="button" className="btn-ghost" onClick={onBackHome}>
                    Kembali ke Beranda
                  </button>
                )}
              </div>
              <button
                type="button"
                className="btn-primary"
                onClick={handleNextQuestion}
              >
                {currentIndex === QUIZ_QUESTIONS.length - 1
                  ? 'Lanjut ke Data Diri'
                  : 'Pertanyaan Berikutnya'}
              </button>
            </div>
          </div>
        )}

        {phase === 'lead' && (
          <div className="quiz-card">
            <div className="progress-header">
              <div className="progress-row">
                <span>Langkah Terakhir</span>
                <span className="counter-mono">08 / 08 Terjawab</span>
              </div>
              <progress
                className="quiz-progress"
                value={8}
                max={8}
                aria-label="Semua 8 pertanyaan sudah terjawab"
              />
            </div>

            <h1 ref={leadHeadingRef} tabIndex={-1}>
              Satu langkah sebelum hasil gaya belajarmu muncul
            </h1>
            <p className="section-sub">
              Masukkan nama dan email untuk membuka ringkasan hasil beserta 4 tips belajar yang sesuai dengan jawabanmu.
            </p>

            <div className="notice-box">
              Catatan simulasi: formulir ini bersifat dummy untuk kebutuhan prototipe tugas praktik.
              Data nama dan email tidak dikirim ke server atau database mana pun.
            </div>

            <form className="form-stack" noValidate onSubmit={handleLeadSubmit}>
              <div className="field">
                <label htmlFor="lead-name">
                  Nama Lengkap <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="lead-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  enterKeyHint="next"
                  value={leadName}
                  aria-invalid={showNameError ? 'true' : 'false'}
                  aria-describedby={showNameError ? 'lead-name-error' : undefined}
                  className={showNameError ? 'user-invalid-fallback' : undefined}
                  onChange={(e) => {
                    setLeadName(e.target.value);
                    if (liveAnnouncement) setLiveAnnouncement('');
                  }}
                  onBlur={() => {
                    setTouchedFields((prev) => ({ ...prev, name: true }));
                    if (nameError) queueAnnouncement(`Nama Lengkap: ${nameError}`);
                  }}
                />
                <span id="lead-name-error" className={`error-msg ${showNameError ? 'is-visible' : ''}`}>
                  Perhatian: {nameError}
                </span>
              </div>

              <div className="field">
                <label htmlFor="lead-email">
                  Alamat Email <span aria-hidden="true">*</span>
                </label>
                <span id="lead-email-hint" className="field-hint">
                  Contoh format: nama@email.com
                </span>
                <input
                  ref={emailInputRef}
                  id="lead-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="done"
                  value={leadEmail}
                  aria-invalid={showEmailError ? 'true' : 'false'}
                  aria-describedby={
                    showEmailError ? 'lead-email-hint lead-email-error' : 'lead-email-hint'
                  }
                  className={showEmailError ? 'user-invalid-fallback' : undefined}
                  onChange={(e) => {
                    setLeadEmail(e.target.value);
                    if (liveAnnouncement) setLiveAnnouncement('');
                  }}
                  onBlur={() => {
                    setTouchedFields((prev) => ({ ...prev, email: true }));
                    if (emailError) queueAnnouncement(`Alamat Email: ${emailError}`);
                  }}
                />
                <span id="lead-email-error" className={`error-msg ${showEmailError ? 'is-visible' : ''}`}>
                  Perhatian: {emailError}
                </span>
              </div>

              <div className="quiz-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setPhase('questions')}
                >
                  Cek Lagi Jawaban
                </button>
                <button type="submit" className="btn-primary">
                  Lihat Hasil Gaya Belajar
                </button>
              </div>
            </form>
          </div>
        )}

        {phase === 'result' && (
          <div className="quiz-card">
            <div className="result-summary">
              <p className="result-greeting">Hasil untuk {leadName.trim()}</p>
              <h1 ref={resultHeadingRef} tabIndex={-1}>
                {evaluation.headline}
              </h1>
              <p className="section-sub">{evaluation.description}</p>
            </div>

            <div className="breakdown-shell">
              <h2>Rincian kecenderungan dari 8 soal</h2>
              <ul className="breakdown-list section-gap-sm">
                {(['visual', 'auditori', 'kinestetik'] as LearningStyle[]).map((key) => {
                  const score = evaluation.breakdown[key];
                  const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
                  const isTop = evaluation.primaryStyles.includes(key);
                  return (
                    <li key={key} className="breakdown-item">
                      <div className="breakdown-top">
                        <span>{STYLE_PROFILES[key].title}</span>
                        <span className="counter-mono">{score} / 8</span>
                      </div>
                      <div className="bar-track" aria-hidden="true">
                        <div
                          className={`bar-fill ${isTop ? 'bar-fill--top' : ''}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h2>4 tips belajar yang bisa langsung kamu coba</h2>
              <ol className="tips-list section-gap-sm">
                {evaluation.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ol>
            </div>

            <details className="tracking-details">
              <summary>Ringkasan simulasi event tracking (untuk peninjauan)</summary>
              <p className="section-gap-sm">
                Simulasi event di sesi ini (mengacu rancangan Meta Pixel pada Bagian 2, tanpa
                mengirim data ke akun iklan mana pun):
              </p>
              <ol className="tracking-log">
                {trackingLog.map((entry, idx) => (
                  <li key={idx}>
                    <code>{entry.event}</code> ({entry.time}): {entry.detail}
                  </li>
                ))}
              </ol>
            </details>

            <div className="quiz-actions">
              <button type="button" className="btn-secondary" onClick={handleResetQuiz}>
                Ulangi Kuis
              </button>
              <button type="button" className="btn-primary" onClick={onBackHome}>
                Kembali ke Halaman Utama
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
