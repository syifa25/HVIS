import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Play,
  RotateCcw,
  Award,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Users,
  Home,
  Heart,
  Layers,
  AlertCircle
} from 'lucide-react';
import { GAME_CHAPTERS } from '../../data/etikaGameData';
import GameStageVisual from '../../components/GameStageVisual';

function shuffleArray(array) {
  const cloned = [...array];
  for (let i = cloned.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned;
}

export default function EtikaGame() {
  // 'intro' | 'chapter-select' | 'playing' | 'result'
  const [screen, setScreen] = useState('intro');
  const [selectedChapterId, setSelectedChapterId] = useState(1);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);

  // State efek ketik huruf per huruf (typewriter)
  const [typedSpeech, setTypedSpeech] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Skor tersembunyi selama dialog berlangsung (maksimal 50 per bab)
  const [totalPoints, setTotalPoints] = useState(0);
  const [pillarTotals, setPillarTotals] = useState({
    adab: 0,
    kepribadian: 0,
    privasi: 0
  });

  const currentChapter =
    GAME_CHAPTERS.find((c) => c.id === selectedChapterId) || GAME_CHAPTERS[0];
  const currentScenario = currentChapter.scenarios[scenarioIndex];

  const shuffledChoices = useMemo(() => {
    if (!currentScenario) return [];
    return shuffleArray(currentScenario.choices);
  }, [currentScenario]);

  // Teks dialog aktif yang sedang diucapkan tuan rumah
  const activeDialogText = useMemo(() => {
    if (!currentScenario) return '';
    return selectedChoice ? selectedChoice.hostReply : currentScenario.hostSpeech;
  }, [currentScenario, selectedChoice]);

  // Efek animasi mengetik huruf per huruf setiap kali dialog berubah
  useEffect(() => {
    if (screen !== 'playing' || !activeDialogText) return;

    setTypedSpeech('');
    setIsTyping(true);
    let currentIdx = 0;

    const timer = setInterval(() => {
      currentIdx += 1;
      setTypedSpeech(activeDialogText.slice(0, currentIdx));
      if (currentIdx >= activeDialogText.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 24); // kecepatan 24ms per huruf

    return () => clearInterval(timer);
  }, [activeDialogText, screen]);

  // Klik kotak dialog jika pemain ingin langsung memunculkan seluruh kalimat
  const handleSkipTyping = () => {
    if (isTyping) {
      setTypedSpeech(activeDialogText);
      setIsTyping(false);
    }
  };

  const startChapter = (chapterId) => {
    setSelectedChapterId(chapterId);
    setScenarioIndex(0);
    setSelectedChoice(null);
    setTotalPoints(0);
    setPillarTotals({ adab: 0, kepribadian: 0, privasi: 0 });
    setScreen('playing');
  };

  const handleChooseOption = (choice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);
    setTotalPoints((prev) => prev + choice.points);
    setPillarTotals((prev) => ({
      adab: prev.adab + choice.pillars.adab,
      kepribadian: prev.kepribadian + choice.pillars.kepribadian,
      privasi: prev.privasi + choice.pillars.privasi
    }));
  };

  const handleNext = () => {
    setSelectedChoice(null);
    if (scenarioIndex + 1 < currentChapter.scenarios.length) {
      setScenarioIndex((prev) => prev + 1);
    } else {
      setScreen('result');
    }
  };

  const adabPercent = Math.max(0, Math.min(100, Math.round((pillarTotals.adab / 50) * 100)));
  const kepribadianPercent = Math.max(
    0,
    Math.min(100, Math.round((pillarTotals.kepribadian / 50) * 100))
  );
  const privasiPercent = Math.max(
    0,
    Math.min(100, Math.round((pillarTotals.privasi / 50) * 100))
  );

  const getResultEvaluation = () => {
    const pillarsList = [
      {
        name: 'Adab',
        value: adabPercent,
        tip: 'Perhatikan salam pembuka, izin sebelum duduk/menggunakan fasilitas, serta pamit penutup.'
      },
      {
        name: 'Kepribadian',
        value: kepribadianPercent,
        tip: 'Jaga fokus penuh saat lawan bicara berbicara dan hindari topik pembicaraan yang memicu gosip.'
      },
      {
        name: 'Rasa Hormat terhadap Privasi',
        value: privasiPercent,
        tip: 'Hormati waktu istirahat tuan rumah, jangan menyentuh barang pribadi, dan batasi ruang gerak hanya di area tamu.'
      }
    ];
    const lowestPillar = [...pillarsList].sort((a, b) => a.value - b.value)[0];

    if (totalPoints >= 40) {
      return {
        predicate: 'Tamu Teladan',
        badgeClass: 'bg-[#DDE8D8] text-[#285541]',
        summary:
          'Mampu menjaga adab, bersikap ramah, dan menghormati privasi dengan sangat baik sepanjang kunjungan.',
        advice: `Pertahankan sikapmu! Sebagai pengingat tambahan: ${lowestPillar.tip}`
      };
    }
    if (totalPoints >= 25) {
      return {
        predicate: 'Tamu Cukup Sopan',
        badgeClass: 'bg-[#F7ECD8] text-[#8A6218]',
        summary:
          'Sudah memahami dasar etika bertamu, tetapi masih perlu meningkatkan kepekaan pada salah satu pilar.',
        advice: `Fokus perbaikan pada pilar ${lowestPillar.name} (${lowestPillar.value}%): ${lowestPillar.tip}`
      };
    }
    return {
      predicate: 'Perlu Evaluasi Sikap',
      badgeClass: 'bg-[#EEDBD2] text-[#9A3B2B]',
      summary:
        'Banyak pilihan yang berpotensi membuat tuan rumah merasa kurang nyaman. Disarankan menekan tombol Main Lagi untuk berlatih.',
      advice: `Perhatian utama pada pilar ${lowestPillar.name} (${lowestPillar.value}%): ${lowestPillar.tip}`
    };
  };

  return (
    <main className="min-h-screen bg-[#F9F6EB] py-10 px-4 sm:px-8 text-[#39483B]">
      <div className="max-w-4xl mx-auto">
        {/* Header Game */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-[#66836B] mb-1">
              SIMULASI DIALOG INTERAKTIF
            </p>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#285541]">
              Etika Bertamu dalam Bermasyarakat
            </h1>
          </div>

          {screen !== 'intro' && (
            <button
              onClick={() => setScreen('chapter-select')}
              className="px-3.5 py-2 rounded-xl bg-white border border-[#DCE4D8] text-xs font-semibold text-[#285541] hover:bg-[#EEF2E7] transition cursor-pointer"
            >
              Daftar Bab Kunjungan
            </button>
          )}
        </div>

        {/* 1. HALAMAN INSTRUKSI */}
        {screen === 'intro' && (
          <div className="bg-[#FFFDF7] rounded-3xl p-6 sm:p-10 border border-[#EAE7DC] shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#285541] text-[#F9F6EB] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#285541]">
                  Instruksi Permainan
                </h2>
                <p className="text-xs text-[#747D70]">
                  Pahami 3 hal berikut sebelum memulai simulasi dialog
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-7">
              <div className="bg-[#EEF2E7] rounded-2xl p-5 border border-[#DCE4D8]">
                <div className="w-9 h-9 rounded-xl bg-[#285541] text-white flex items-center justify-center mb-3">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#66836B]">
                  01 • Peran Pemain
                </span>
                <h3 className="font-serif font-bold text-base text-[#285541] mt-1 mb-1.5">
                  Menjadi Tamu yang Peka
                </h3>
                <p className="text-xs text-[#5C665B] leading-relaxed">
                  Kamu berperan sebagai tamu yang berkunjung ke rumah teman, tetangga, dan
                  keluarga dari awal datang hingga berpamitan pulang.
                </p>
              </div>

              <div className="bg-[#F7ECD8] rounded-2xl p-5 border border-[#EADBC0]">
                <div className="w-9 h-9 rounded-xl bg-[#96713C] text-white flex items-center justify-center mb-3">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A6218]">
                  02 • Cara Memilih Dialog
                </span>
                <h3 className="font-serif font-bold text-base text-[#2C2415] mt-1 mb-1.5">
                  4 Opsi Dilema Nyata
                </h3>
                <p className="text-xs text-[#5C4924] leading-relaxed">
                  Setiap bab memiliki 5 tahap situasi. Pilih 1 dari 4 tindakan/kalimat
                  terbaik, lalu amati balasan serta ekspresi tuan rumah.
                </p>
              </div>

              <div className="bg-[#EEDBD2] rounded-2xl p-5 border border-[#DFC4B8]">
                <div className="w-9 h-9 rounded-xl bg-[#A85E47] text-white flex items-center justify-center mb-3">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A3B2B]">
                  03 • 3 Pilar Penilaian
                </span>
                <h3 className="font-serif font-bold text-base text-[#2E1915] mt-1 mb-1.5">
                  Adab, Kepribadian, Privasi
                </h3>
                <p className="text-xs text-[#5E382E] leading-relaxed">
                  Skor disembunyikan selama bermain agar kamu fokus pada situasi, lalu
                  ditampilkan lengkap di halaman evaluasi akhir.
                </p>
              </div>
            </div>

            <button
              onClick={() => setScreen('chapter-select')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#285541] hover:bg-[#1D4030] text-white font-semibold text-sm px-8 py-3.5 rounded-xl transition cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Mulai Bermain
            </button>
          </div>
        )}

        {/* 2. HALAMAN PEMILIHAN BAB */}
        {screen === 'chapter-select' && (
          <div className="bg-[#FFFDF7] rounded-3xl p-6 sm:p-9 border border-[#EAE7DC] shadow-sm">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#66836B]">
                PILIH SKENARIO KUNJUNGAN
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#285541] mt-1">
                Mau Bertamu ke Mana Hari Ini?
              </h2>
              <p className="text-xs sm:text-sm text-[#747D70] mt-1">
                Setiap bab terdiri dari 5 tahap dialog berurutan dengan skor maksimal 50 poin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {GAME_CHAPTERS.map((chapter) => {
                const IconComp =
                  chapter.id === 1 ? Users : chapter.id === 2 ? Home : Heart;
                return (
                  <div
                    key={chapter.id}
                    className="flex flex-col justify-between bg-[#F9F8F3] rounded-2xl p-5 border border-[#DCE4D8] hover:border-[#285541] transition"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-1 rounded-lg bg-[#DDE8D8] text-[#285541] text-[11px] font-bold">
                          {chapter.chapterLabel}
                        </span>
                        <IconComp className="w-4 h-4 text-[#66836B]" />
                      </div>
                      <h3 className="font-serif font-bold text-lg text-[#285541] mb-1">
                        {chapter.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#66836B] mb-2.5">
                        Tuan Rumah: {chapter.hostName} ({chapter.hostRole})
                      </p>
                      <p className="text-xs text-[#687367] leading-relaxed mb-5">
                        {chapter.description}
                      </p>
                    </div>

                    <button
                      onClick={() => startChapter(chapter.id)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#285541] hover:bg-[#1D4030] text-white text-xs font-semibold py-3 rounded-xl transition cursor-pointer"
                    >
                      Mainkan {chapter.chapterLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. SESI DIALOG INTERAKTIF */}
        {screen === 'playing' && currentScenario && (
          <div className="bg-[#FFFDF7] rounded-3xl p-5 sm:p-8 border border-[#EAE7DC] shadow-sm">
            {/* Bar Status Atas */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#EAE7DC]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#285541]">
                  {currentChapter.chapterLabel}: {currentChapter.title}
                </span>
                <p className="text-xs text-[#747D70] mt-0.5">
                  {currentScenario.stepLabel} • {currentChapter.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-[#EEF2E7] text-[#285541] text-xs font-bold">
                  Pertanyaan {scenarioIndex + 1} / 5
                </span>
              </div>
            </div>

            {/* Panggung Visual Karakter dengan Animasi Ekspresi & Gestur */}
            <GameStageVisual
              characterType={currentChapter.characterType}
              hostName={currentChapter.hostName}
              hostRole={currentChapter.hostRole}
              sceneTheme={currentChapter.sceneTheme}
              expression={selectedChoice ? selectedChoice.expression : 'neutral'}
              gestureText={
                selectedChoice
                  ? selectedChoice.gestureText
                  : `${currentChapter.hostName} sedang bersiap menanggapi sikapmu`
              }
            />

            {/* Narasi Situasi & Kotak Dialog Beranimasi Ketik */}
            <div className="bg-[#EEF2E7] rounded-2xl p-4 sm:p-5 mb-5 border border-[#DCE4D8]">
              <p className="text-xs sm:text-sm text-[#39483B] leading-relaxed mb-3">
                {currentScenario.narration}
              </p>
              <div
                onClick={handleSkipTyping}
                title={isTyping ? 'Klik untuk menampilkan seluruh kalimat' : ''}
                className={`bg-white rounded-xl p-3.5 border border-[#DCE4D8] min-h-[74px] ${
                  isTyping ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#285541]">
                    {selectedChoice
                      ? `Balasan ${currentChapter.hostName}:`
                      : `${currentChapter.hostName}:`}
                  </span>
                  {isTyping && (
                    <span className="text-[10px] text-[#747D70]">
                      Klik untuk percepat ▸
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-[#1E2B24] italic leading-relaxed">
                  "{typedSpeech}
                  {isTyping && (
                    <span className="inline-block w-1.5 h-4 ml-0.5 bg-[#285541] animate-pulse align-middle" />
                  )}
                  "
                </p>
              </div>
            </div>

            {/* 4 Pilihan Kalimat / Tindakan */}
            {!selectedChoice ? (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#66836B] mb-3">
                  Pilih Dialog atau Tindakanmu:
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {shuffledChoices.map((choice, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleChooseOption(choice)}
                      className="w-full text-left p-4 rounded-2xl bg-white hover:bg-[#EEF2E7] border border-[#DCE4D8] hover:border-[#285541] transition flex items-start gap-3 cursor-pointer"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#EEF2E7] text-[#285541] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-xs sm:text-sm text-[#2E3B30] leading-relaxed">
                        {choice.text}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Konsekuensi Langsung Setelah Memilih */
              <div className="bg-[#F7ECD8] rounded-2xl p-5 border border-[#E6D4B3]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7A5612] mb-1.5">
                  Konsekuensi Sosial Pilihanmu
                </p>
                <p className="text-sm font-medium text-[#2C2415] mb-3">
                  {selectedChoice.text}
                </p>
                <p className="text-xs text-[#4A3D24] bg-white/80 rounded-xl p-3 border border-[#EADBC0]">
                  {selectedChoice.feedback}
                </p>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 bg-[#285541] hover:bg-[#1D4030] text-white text-xs font-semibold px-6 py-3 rounded-xl transition cursor-pointer"
                  >
                    {scenarioIndex + 1 < 5
                      ? 'Lanjut ke Tahap Berikutnya'
                      : 'Lihat Evaluasi & Hasil Akhir'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. HALAMAN EVALUASI & HASIL AKHIR BAB */}
        {screen === 'result' && (
          <div className="bg-[#FFFDF7] rounded-3xl p-6 sm:p-10 border border-[#EAE7DC] shadow-sm">
            {(() => {
              const evalResult = getResultEvaluation();
              return (
                <>
                  <div className="text-center max-w-xl mx-auto mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-[#285541] text-[#F9F6EB] flex items-center justify-center mx-auto mb-3">
                      <Award className="w-7 h-7" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#66836B] mb-1">
                      HASIL {currentChapter.chapterLabel} • {currentChapter.title.toUpperCase()}
                    </p>
                    <div className="text-4xl font-serif font-bold text-[#285541] my-2">
                      {totalPoints}{' '}
                      <span className="text-lg font-normal text-[#747D70]">/ 50 Poin</span>
                    </div>
                    <span
                      className={`inline-block px-4 py-1 rounded-full text-xs font-bold tracking-wide ${evalResult.badgeClass}`}
                    >
                      {evalResult.predicate}
                    </span>
                    <p className="text-sm text-[#5C665B] leading-relaxed mt-3">
                      {evalResult.summary}
                    </p>
                  </div>

                  {/* Rincian Capaian 3 Pilar */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-[#EEF2E7] rounded-2xl p-5 border border-[#DCE4D8]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#285541]">
                          <HeartHandshake className="w-4 h-4" />
                          Adab
                        </span>
                        <span className="text-sm font-bold text-[#285541]">
                          {adabPercent}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#DCE4D8] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#285541] rounded-full"
                          style={{ width: `${adabPercent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-[#5C665B] mt-2">
                        Tata krama, tutur kata sopan, dan norma bertamu.
                      </p>
                    </div>

                    <div className="bg-[#F7ECD8] rounded-2xl p-5 border border-[#EADBC0]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A5612]">
                          <Sparkles className="w-4 h-4" />
                          Kepribadian
                        </span>
                        <span className="text-sm font-bold text-[#7A5612]">
                          {kepribadianPercent}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#E6D4B3] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#96713C] rounded-full"
                          style={{ width: `${kepribadianPercent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-[#6E5933] mt-2">
                        Sikap ramah, empati, kejujuran, dan pembawaan diri.
                      </p>
                    </div>

                    <div className="bg-[#EEDBD2] rounded-2xl p-5 border border-[#DFC4B8]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A3B27]">
                          <ShieldCheck className="w-4 h-4" />
                          Privasi
                        </span>
                        <span className="text-sm font-bold text-[#8A3B27]">
                          {privasiPercent}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#DFC4B8] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#A85E47] rounded-full"
                          style={{ width: `${privasiPercent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-[#6E4438] mt-2">
                        Menghormati ruang privat, barang, dan waktu tuan rumah.
                      </p>
                    </div>
                  </div>

                  {/* Saran Perbaikan Singkat */}
                  <div className="bg-[#F9F8F3] rounded-2xl p-4 border border-[#DCE4D8] flex items-start gap-3 mb-7">
                    <AlertCircle className="w-5 h-5 text-[#285541] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#285541] mb-0.5">
                        Saran Perbaikan Singkat
                      </p>
                      <p className="text-xs text-[#5C665B] leading-relaxed">
                        {evalResult.advice}
                      </p>
                    </div>
                  </div>

                  {/* Tombol Main Lagi & Pilih Bab Lain */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#EAE7DC]">
                    <button
                      onClick={() => startChapter(currentChapter.id)}
                      className="inline-flex items-center gap-2 bg-[#285541] hover:bg-[#1D4030] text-white text-sm font-semibold px-6 py-3 rounded-xl transition cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Main Lagi
                    </button>
                    <button
                      onClick={() => setScreen('chapter-select')}
                      className="inline-flex items-center gap-2 bg-white hover:bg-[#EEF2E7] text-[#285541] border border-[#C9D0C2] text-sm font-semibold px-6 py-3 rounded-xl transition cursor-pointer"
                    >
                      <Layers className="w-4 h-4" />
                      Pilih Bab Lain
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>
    </main>
  );
}