import { useState } from 'react';
import { QUIZ_QUESTIONS, STYLE_PROFILES, type LearningStyle } from '../domain/quiz';

interface LandingPageProps {
  onStartQuiz: (initialQ1?: LearningStyle) => void;
}

export function LandingPage({ onStartQuiz }: LandingPageProps) {
  const [sampleAnswer, setSampleAnswer] = useState<LearningStyle>('visual');
  const firstQuestion = QUIZ_QUESTIONS[0];

  return (
    <>
      <section id="atas" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Kuis gaya belajar untuk siswa SMA dan mahasiswa</p>
            <h1>Belajar lebih pas dengan cara kerja otakmu, bukan ikut cara teman.</h1>
            <p className="hero-lead">
              BelajarPas membantu kamu memetakan apakah kamu lebih cepat menyerap materi lewat
              tampilan visual, penjelasan auditori, atau praktik kinestetik lewat 8 pertanyaan singkat.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onStartQuiz()}
              >
                Mulai Kuis 8 Soal
              </button>
              <a href="#cara-kerja" className="btn-secondary">
                Lihat cara kerjanya
              </a>
            </div>
            <p className="hero-note">
              Tanpa membuat akun atau login. Hasil dan 4 tips belajar langsung keluar setelah selesai.
            </p>
          </div>

          <div className="preview-shell">
            <div className="preview-card">
              <div className="preview-meta">
                <span>Cuplikan Pertanyaan</span>
                <span className="counter-mono">01 / 08</span>
              </div>
              <fieldset className="preview-fieldset">
                <legend className="preview-legend">{firstQuestion.prompt}</legend>
                <div className="option-stack">
                  {firstQuestion.options.map((option) => (
                    <label key={option.id} className="radio-card" htmlFor={`preview-${option.id}`}>
                      <input
                        id={`preview-${option.id}`}
                        type="radio"
                        name="preview-q1"
                        value={option.style}
                        checked={sampleAnswer === option.style}
                        onChange={() => setSampleAnswer(option.style)}
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onStartQuiz(sampleAnswer)}
              >
                Lanjut ke Pertanyaan 2
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="masalah" className="section-band">
        <div className="container problem-split">
          <div className="problem-lead">
            <h2>Sudah duduk belajar berjam-jam, tapi materinya tetap cepat hilang</h2>
            <p className="section-sub">
              Masalahnya sering bukan di niat belajar, melainkan cara belajar yang tidak cocok
              dengan kebiasaanmu saat menerima informasi baru.
            </p>
          </div>
          <ul className="ruled-list">
            <li className="ruled-list-item">
              <h3>Membaca catatan berulang kali, lalu lupa saat ujian</h3>
              <p>
                Jika kamu sebenarnya tipe kinestetik atau auditori, membaca teks polos berjam-jam
                membuat otak cepat jenuh sebelum konsepnya masuk.
              </p>
            </li>
            <li className="ruled-list-item">
              <h3>Meniru metode teman yang hasilnya berbeda</h3>
              <p>
                Ada teman yang betah membuat mind map penuh warna, ada yang cukup mendengarkan
                rekaman penjelasan. Mengikuti metode orang lain tanpa tahu kecocokannya sering bikin frustrasi.
              </p>
            </li>
            <li className="ruled-list-item">
              <h3>Susah menjaga fokus saat belajar mandiri</h3>
              <p>
                Begitu tahu cara belajar yang paling masuk akal buatmu, menyusun jadwal belajar menjelang
                UTS, UAS, atau UTBK terasa lebih ringan karena langsung memakai format yang pas.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section id="manfaat" className="section-band section-band--subtle">
        <div className="container">
          <div className="section-header">
            <h2>Tiga profil gaya belajar yang akan dipetakan</h2>
            <p className="section-sub">
              Setiap hasil menunjukkan perbandingan skor dari ketiga kecenderungan, bukan sekadar label tunggal yang kaku.
            </p>
          </div>
          <div className="profiles-grid">
            {(['visual', 'auditori', 'kinestetik'] as LearningStyle[]).map((key) => {
              const profile = STYLE_PROFILES[key];
              return (
                <article key={key} className="profile-item">
                  <span className="profile-tag">Profil {profile.title}</span>
                  <h3>{profile.shortTag}</h3>
                  <p>{profile.summary}</p>
                  <p className="profile-example">
                    <strong>Contoh kebiasaan:</strong> {profile.tips[0]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="cara-kerja" className="section-band">
        <div className="container">
          <div className="section-header">
            <h2>Cara kerja BelajarPas dalam 4 langkah</h2>
            <p className="section-sub">
              Dirancang ringkas agar bisa langsung dicoba dari HP maupun laptop dalam sekali duduk.
            </p>
          </div>
          <ol className="steps-grid">
            <li className="step-row">
              <span className="step-number">01</span>
              <div>
                <h3>Jawab 8 pertanyaan singkat</h3>
                <p>
                  Pilih jawaban yang paling menggambarkan kebiasaanmu saat di kelas, membuat catatan, dan menghadapi ujian.
                </p>
              </div>
            </li>
            <li className="step-row">
              <span className="step-number">02</span>
              <div>
                <h3>Isi nama dan email</h3>
                <p>
                  Sebelum hasil muncul, kamu mengisi nama dan email (pada versi demo ini bersifat simulasi lokal saja).
                </p>
              </div>
            </li>
            <li className="step-row">
              <span className="step-number">03</span>
              <div>
                <h3>Lihat hasil dan skor tiap gaya</h3>
                <p>
                  Sistem menghitung komposisi jawabanmu untuk menentukan gaya belajar dominan atau kombinasi yang seimbang.
                </p>
              </div>
            </li>
            <li className="step-row">
              <span className="step-number">04</span>
              <div>
                <h3>Langsung praktikkan 4 tips belajar</h3>
                <p>
                  Kamu mendapat rekomendasi langkah belajar yang konkret untuk langsung diterapkan di pelajaran atau mata kuliahmu.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container">
          <div className="closing-box">
            <div>
              <h2>Penasaran gaya belajarmu condong ke mana?</h2>
              <p className="section-sub">
                Coba 8 pertanyaannya sekarang, butuh waktu sekitar dua menit.
              </p>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onStartQuiz()}
            >
              Coba Kuis Sekarang
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
