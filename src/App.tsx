import { useCallback, useEffect, useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { QuizFlow } from './components/QuizFlow';
import type { LearningStyle } from './domain/quiz';

type PageView = 'landing' | 'quiz';
type ThemeMode = 'light' | 'dark';

interface TrackingEventEntry {
  time: string;
  event: string;
  detail: string;
}

export function App() {
  const [view, setView] = useState<PageView>('landing');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [initialQ1, setInitialQ1] = useState<LearningStyle | undefined>(undefined);
  const [trackingLog, setTrackingLog] = useState<TrackingEventEntry[]>([]);

  const logEvent = useCallback((event: string, detail: string) => {
    const time = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setTrackingLog((prev) => [...prev, { time, event, detail }]);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    logEvent('PageView', 'Pengunjung membuka halaman BelajarPas');
  }, [logEvent]);

  useEffect(() => {
    if (view === 'quiz') {
      document.title = 'Kuis Gaya Belajar | BelajarPas';
    } else {
      document.title = 'BelajarPas: Kuis Gaya Belajar untuk Siswa SMA dan Mahasiswa';
    }
  }, [view]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleStartQuiz = (pickedQ1?: LearningStyle) => {
    setInitialQ1(pickedQ1);
    setMobileMenuOpen(false);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    setInitialQ1(undefined);
    setMobileMenuOpen(false);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Lewati ke konten utama
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#atas"
            className="brand-wordmark"
            onClick={(e) => {
              if (view === 'quiz') {
                e.preventDefault();
                handleBackHome();
              }
            }}
          >
            <span className="brand-wordmark-text">BelajarPas</span>
          </a>

          <div className="header-controls">
            {view === 'landing' && (
              <nav className="desktop-nav" aria-label="Navigasi utama">
                <ul className="nav-links">
                  <li>
                    <a href="#masalah" className="nav-link">
                      Masalah
                    </a>
                  </li>
                  <li>
                    <a href="#manfaat" className="nav-link">
                      Profil
                    </a>
                  </li>
                  <li>
                    <a href="#cara-kerja" className="nav-link">
                      Cara Kerja
                    </a>
                  </li>
                </ul>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => handleStartQuiz()}
                >
                  Coba Kuis
                </button>
              </nav>
            )}

            {view === 'quiz' && (
              <button
                type="button"
                className="btn-ghost"
                onClick={handleBackHome}
              >
                Halaman Utama
              </button>
            )}

            <button
              type="button"
              className="btn-ghost"
              aria-pressed={theme === 'dark'}
              onClick={toggleTheme}
            >
              {theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
            </button>

            {view === 'landing' && (
              <button
                type="button"
                className="menu-toggle"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? 'Tutup Menu' : 'Menu'}
              </button>
            )}
          </div>
        </div>

        {view === 'landing' && mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="container mobile-drawer"
            aria-label="Navigasi seluler"
          >
            <ul className="nav-links">
              <li>
                <a
                  href="#masalah"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Masalah
                </a>
              </li>
              <li>
                <a
                  href="#manfaat"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profil Gaya Belajar
                </a>
              </li>
              <li>
                <a
                  href="#cara-kerja"
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Cara Kerja
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleStartQuiz()}
                >
                  Mulai Kuis 8 Soal
                </button>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content">
        {view === 'landing' ? (
          <LandingPage onStartQuiz={handleStartQuiz} />
        ) : (
          <QuizFlow
            initialQ1={initialQ1}
            onBackHome={handleBackHome}
            onLogEvent={logEvent}
            trackingLog={trackingLog}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            BelajarPas: Kuis Gaya Belajar untuk siswa SMA dan mahasiswa (prototipe simulasi lokal).
          </p>
          <div className="footer-links">
            {view === 'landing' ? (
              <>
                <a href="#atas">Kembali ke atas</a>
                <button type="button" onClick={() => handleStartQuiz()}>
                  Buka Kuis
                </button>
              </>
            ) : (
              <button type="button" onClick={handleBackHome}>
                Kembali ke Beranda
              </button>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
