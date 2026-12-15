import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import lampu from "../../assets/lampu.png";

const SIMULATION_DATA = {
  sampah: {
    id: 'sampah',
    label: 'Bakar Sampah Sembarangan',
    legalRule: 'UU No. 18 Tahun 2008 tentang Pengelolaan Sampah (Pasal 29)',
    legalDesc:
      'Membakar sampah secara terbuka di permukiman dilarang karena melepaskan zat beracun (dioksin) dan merampas hak tetangga atas udara bersih.',
    levels: {
      ringan: {
        status: 'Terasa',
        selfPercent: 32,
        envPercent: 38,
        selfPoints: [
          'Asap bisa membuat mata perih dan memicu batuk ringan.',
          'Api berisiko merambat ke benda sekitar jika ditinggal tanpa pengawasan.'
        ],
        envPoints: [
          'Bau asap dan abu ringan mulai masuk ke halaman dan jemuran tetangga terdekat.',
          'Kualitas udara di sekitar titik pembakaran menurun sesaat.'
        ]
      },
      sedang: {
        status: 'Mengganggu',
        selfPercent: 65,
        envPercent: 72,
        selfPoints: [
          'Paparan zat kimia pembakaran plastik terhirup lebih pekat.',
          'Berisiko memicu teguran dari tetangga atau pengurus RT.'
        ],
        envPoints: [
          'Asap dan jelaga mengepung satu blok rumah serta mengotori pakaian warga.',
          'Jarak pandang pengendara di gang ikut terganggu.'
        ]
      },
      parah: {
        status: 'Berbahaya',
        selfPercent: 92,
        envPercent: 98,
        selfPoints: [
          'Risiko gangguan pernapasan akut (ISPA) meningkat drastis.',
          'Melanggar aturan pengelolaan sampah dan berpotensi terkena sanksi.'
        ],
        envPoints: [
          'Polusi udara berat menyelimuti seluruh area permukiman tanpa ruang udara bersih.',
          'Memicu sesak napas bagi anak-anak, lansia, dan penderita asma.'
        ]
      }
    },
    solutions: [
      'Pilah sampah organik (dijadikan kompos) dan sampah anorganik (disetor ke bank sampah).',
      'Gunakan wadah atau karung tertutup agar sampah tidak menumpuk dan berbau sebelum diangkut.',
      'Manfaatkan layanan pengangkutan sampah rutin yang dikelola lingkungan setempat.'
    ]
  },
  knalpot: {
    id: 'knalpot',
    label: 'Knalpot Racing',
    legalRule: 'Permen LHK No. 56 Tahun 2019 & Pasal 285 UU LLAJ',
    legalDesc:
      'Ambang batas kebisingan sepeda motor maksimal adalah 80–83 dB. Penggunaan knalpot bising di atas batas tersebut melanggar ketertiban umum dan dapat dikenai sanksi tilang.',
    levels: {
      ringan: {
        status: 'Terasa',
        selfPercent: 38,
        envPercent: 52,
        selfPoints: [
          'Suara bising (±95 dB) mulai membuat telinga pengendara cepat lelah.',
          'Berisiko terkena tilang karena melanggar ambang batas kebisingan.'
        ],
        envPoints: [
          'Suara raungan mengejutkan warga yang sedang beristirahat atau belajar.',
          'Mengganggu konsentrasi pengendara lain di dekatnya.'
        ]
      },
      sedang: {
        status: 'Mengganggu',
        selfPercent: 68,
        envPercent: 84,
        selfPoints: [
          'Risiko penurunan kualitas pendengaran akibat paparan bising berulang.',
          'Suara keras memicu cara berkendara lebih agresif dan rawan kecelakaan.'
        ],
        envPoints: [
          'Suara bersahutan mengganggu ketenangan rumah ibadah, rumah sakit, dan bayi tidur.',
          'Polusi suara menghilangkan kenyamanan ruang publik bersama.'
        ]
      },
      parah: {
        status: 'Memekakkan',
        selfPercent: 94,
        envPercent: 100,
        selfPoints: [
          'Kerusakan saraf pendengaran terjadi jauh lebih cepat.',
          'Berisiko tinggi terkena razia gabungan dan penyitaan kendaraan.'
        ],
        envPoints: [
          'Akumulasi suara (±105+ dB) melumpuhkan ketenangan satu kawasan.',
          'Konsentrasi pengendara sekitar pecah akibat suara mengejutkan dan getaran bising, meningkatkan risiko kecelakaan serta memicu emosi di jalan.'
        ]
      }
    },
    solutions: [
      'Gunakan knalpot standar pabrikan yang sudah memenuhi batas desibel aman.',
      'Kurangi kecepatan dan hindari menggeber gas saat memasuki gang permukiman.',
      'Hormati jam istirahat warga (malam hari) serta area sekitar sekolah, rumah ibadah, dan rumah sakit.'
    ]
  },
  parkir: {
    id: 'parkir',
    label: 'Parkir di Trotoar',
    legalRule: 'Pasal 131 UU No. 22 Tahun 2009 tentang LLAJ',
    legalDesc:
      'Trotoar diperuntukkan khusus bagi pejalan kaki. Memarkir kendaraan di atas trotoar merupakan pelanggaran hak pengguna jalan, terutama lansia dan penyandang disabilitas.',
    levels: {
      ringan: {
        status: 'Terasa',
        selfPercent: 30,
        envPercent: 48,
        selfPoints: [
          'Terasa praktis sesaat karena dekat tujuan, tapi kendaraan rawan terserempet.',
          'Berisiko ditegur pemilik ruko, rumah, atau warga sekitar.'
        ],
        envPoints: [
          'Pejalan kaki harus berjalan sedikit memutar turun ke pinggir aspal.',
          'Mulai menghalangi pandangan kendaraan yang keluar dari gang atau halaman.'
        ]
      },
      sedang: {
        status: 'Mengganggu',
        selfPercent: 62,
        envPercent: 78,
        selfPoints: [
          'Ruang parkir mulai sempit sehingga kendaraan berisiko tergores kendaraan lain.',
          'Rawan terkena penertiban petugas (kunci roda atau tilang).'
        ],
        envPoints: [
          'Jalur trotoar terputus; penyandang disabilitas dan pengguna kursi roda kehilangan akses jalan.',
          'Arus lalu lintas di sampingnya mulai tersendat karena kendaraan melambat menghindari pejalan kaki.'
        ]
      },
      parah: {
        status: 'Sangat Mengganggu',
        selfPercent: 88,
        envPercent: 98,
        selfPoints: [
          'Kendaraan sulit keluar dari barisan karena terhimpit parkir lain.',
          'Risiko tinggi terkena derek, sanksi denda, atau konflik langsung dengan warga.'
        ],
        envPoints: [
          'Trotoar tertutup penuh sehingga pejalan kaki terpaksa berjalan di tengah jalur kendaraan bermotor.',
          'Bahu jalan menyempit drastis, memicu kemacetan panjang dan menghambat akses keluar-masuk warga atau kendaraan darurat.'
        ]
      }
    },
    solutions: [
      'Gunakan tempat parkir resmi atau garasi pribadi meskipun harus berjalan kaki sedikit lebih jauh.',
      'Pastikan kendaraan tidak menutup pagar, pintu masuk, maupun akses pejalan kaki.',
      'Sisakan lebar jalan yang cukup agar mobil dan kendaraan darurat tetap bisa melintas.'
    ]
  }
};

export default function Simulation() {
  const [activeTab, setActiveTab] = useState('sampah');
  const [actorLevel, setActorLevel] = useState(1); // 1 = 1 Orang, 2 = Beberapa Orang, 3 = Banyak Orang Bersamaan
  const [playingAudio, setPlayingAudio] = useState(null);
  const audioRef = useRef(null);

  const currentHabit = SIMULATION_DATA[activeTab];
  const levelKey = actorLevel === 1 ? 'ringan' : actorLevel === 2 ? 'sedang' : 'parah';
  const currentData = currentHabit.levels[levelKey];

  const actorLabel =
    actorLevel === 1
      ? '1 Orang'
      : actorLevel === 2
      ? 'Beberapa Orang'
      : 'Banyak Orang Bersamaan';

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingAudio(null);
  };

  const handleTabChange = (tabId) => {
    stopAudio();
    setActiveTab(tabId);
  };

  // Pemutar audio MP3 dari folder public/sounds/
  const toggleSound = (mode) => {
    if (playingAudio === mode) {
      stopAudio();
      return;
    }

    stopAudio();

    const soundPath =
      mode === 'standar'
        ? '/sounds/knalpot-standar.mp3'
        : '/sounds/knalpot-racing.mp3';

    const audio = new Audio(soundPath);
    audio.volume = mode === 'standar' ? 0.4 : Math.min(1, 0.4 + actorLevel * 0.2);

    audioRef.current = audio;
    setPlayingAudio(mode);

    audio.play().catch(() => {
      alert('Pastikan file knalpot-standar.mp3 dan knalpot-racing.mp3 sudah ada di folder public/sounds/');
      setPlayingAudio(null);
    });

    audio.onended = () => {
      setPlayingAudio(null);
    };
  };

  return (
    <main className="min-h-screen bg-[#F9F8F3] py-12 px-4 sm:px-8 text-[#1E2B24]">
      <div className="max-w-5xl mx-auto">
        {/* Header Halaman */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-[#3A5A40] mb-2">
              SIMULASI DAMPAK
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A3326]">
              Satu kebiasaan, dua sudut pandang
            </h1>
            <p className="text-sm text-[#4A5D52] mt-2">
              Pilih kebiasaan, lalu lihat apa yang berubah saat lebih banyak orang melakukannya.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#E9EFE6] text-[#264635] text-xs font-semibold tracking-wide">
            ⇄ SIMULASI INTERAKTIF
          </span>
        </div>

        {/* Box Utama Simulasi */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#E5EAE2]">
          {/* Pilih Kebiasaan */}
          <p className="text-xs font-bold tracking-wider uppercase text-[#5C7065] mb-3">
            PILIH KEBIASAAN
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#F1F4EE] p-1.5 rounded-2xl mb-6">
            {Object.values(SIMULATION_DATA).map((habit) => (
              <button
                key={habit.id}
                onClick={() => handleTabChange(habit.id)}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium transition-all ${
                  activeTab === habit.id
                    ? 'bg-[#214232] text-white shadow-sm'
                    : 'text-[#3B4F44] hover:bg-[#E4EAE0]'
                }`}
              >
                {habit.label}
              </button>
            ))}
          </div>

          {/* Slider Jumlah Pelaku */}
          <div className="bg-[#F9FBF8] rounded-2xl p-5 border border-[#E5EAE2] mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-bold text-[#1E2B24]">Jumlah Pelaku:</span>
              <span className="text-sm font-semibold text-[#214232]">{actorLabel}</span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={actorLevel}
              onChange={(e) => setActorLevel(Number(e.target.value))}
              className="w-full accent-[#214232] cursor-pointer h-2 bg-[#DCE4D8] rounded-lg"
            />
            <div className="flex justify-between text-xs text-[#64786D] mt-2">
              <span>1 Orang</span>
              <span>Banyak Orang Bersamaan</span>
            </div>

            {/* Pembanding Audio Khusus Knalpot Racing */}
            {activeTab === 'knalpot' && (
              <div className="mt-4 pt-4 border-t border-[#E5EAE2] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => toggleSound('standar')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      playingAudio === 'standar'
                        ? 'bg-[#214232] text-white border-[#214232]'
                        : 'bg-white text-[#214232] border-[#214232] hover:bg-[#E9EFE6]'
                    }`}
                  >
                    {playingAudio === 'standar' ? '⏹ Berhenti' : '▶ Dengar Knalpot Standar'}
                  </button>
                  <button
                    onClick={() => toggleSound('racing')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                      playingAudio === 'racing'
                        ? 'bg-[#B54634] text-white'
                        : 'bg-[#214232] text-white hover:bg-[#183125]'
                    }`}
                  >
                    {playingAudio === 'racing' ? '⏹ Berhenti' : '▶ Dengar Knalpot Racing'}
                  </button>
                </div>
                <span className="text-xs text-[#5C7065]">
                  Bandingkan tingkat kebisingannya secara langsung
                </span>
              </div>
            )}
          </div>

          {/* Kartu Sudut Pandang 1 & 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {/* Sudut Pandang 1 */}
            <div className="bg-[#FDF1D6] rounded-2xl p-6 border border-[#F2DFB6]">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-7 h-7 rounded-lg bg-[#F5E1B5] flex items-center justify-center text-xs">
                  👤
                </span>
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#8A6218]">
                  SUDUT PANDANG 1
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#2C2415] mb-3">
                Dampak untuk Diri Sendiri
              </h2>
              <ul className="space-y-2 text-sm text-[#4A3D24] mb-6 list-disc pl-4">
                {currentData.selfPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
              <div className="flex justify-between text-xs font-semibold text-[#7A5612] mb-1.5">
                <span>Tingkat dampak</span>
                <span>{currentData.status}</span>
              </div>
              <div className="w-full h-2 bg-[#EED9AE] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#A6761D] rounded-full transition-all duration-300"
                  style={{ width: `${currentData.selfPercent}%` }}
                />
              </div>
            </div>

            {/* Sudut Pandang 2 */}
            <div className="bg-[#FBE2DC] rounded-2xl p-6 border border-[#F0C8BF]">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-7 h-7 rounded-lg bg-[#F4CBC1] flex items-center justify-center text-xs">
                  👥
                </span>
                <span className="text-[11px] font-bold tracking-wider uppercase text-[#9A3B2B]">
                  SUDUT PANDANG 2
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#2E1915] mb-3">
                Dampak untuk Orang Lain & Lingkungan
              </h2>
              <ul className="space-y-2 text-sm text-[#4F2D27] mb-6 list-disc pl-4">
                {currentData.envPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
              <div className="flex justify-between text-xs font-semibold text-[#9A3B2B] mb-1.5">
                <span>Tingkat dampak</span>
                <span>{currentData.status}</span>
              </div>
              <div className="w-full h-2 bg-[#EFC3B8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B54634] rounded-full transition-all duration-300"
                  style={{ width: `${currentData.envPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Solusi & Pencegahan */}
          <div className="bg-[#F1F5EE] rounded-2xl p-5 border border-[#DCE4D8] mb-4">
            <h3 className="text-sm font-bold text-[#1A3326] mb-2.5">
              Solusi & Langkah Pencegahan Bersama
            </h3>
            <ul className="space-y-1.5 text-sm text-[#354B3E] list-disc pl-5">
              {currentHabit.solutions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-[#64786D]">
            Ilustrasi dampak ini bersifat kualitatif, bukan hasil pengukuran.
          </p>
        </div>

        {/* Box 1: Tahukah Kamu (Dasar Aturan & Norma) */}
        <div className="mt-6 bg-white rounded-3xl p-6 sm:p-7 border border-[#E5EAE2] border-l-[6px] border-l-[#214232] shadow-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9EFE6] text-[#214232] text-[11px] font-bold tracking-wider uppercase mb-2.5">
            <img
              src={lampu}
              alt="Ikon Lampu"
              className="w-6 h-6 object-contain"
            />
            Tahukah Kamu?
          </span>
          <h3 className="text-base font-bold text-[#1A3326] mb-1">
            {currentHabit.legalRule}
          </h3>
          <p className="text-sm text-[#4A5D52] leading-relaxed">
            {currentHabit.legalDesc}
          </p>
        </div>

        {/* Box 2: Ajakan Terpisah ke Suara Warga */}
        <div className="mt-4 bg-[#E9EFE6] rounded-3xl p-6 sm:p-7 border border-[#D4E0CE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[#1A3326]">
              Melihat kejadian serupa di lingkunganmu?
            </h3>
            <p className="text-sm text-[#354B3E] mt-1">
              Sampaikan keluhan, cerita, atau saranmu di halaman Suara Warga agar menjadi perhatian bersama.
            </p>
          </div>

          <Link
          to="/citizen-voice"
          style={{ color: "#FFFFFF" }}
          className="shrink-0 px-5 py-3 rounded-xl bg-[#214232] !text-white text-xs font-semibold hover:bg-[#183125] transition shadow-sm"
        >
          Sampaikan di Suara Warga →
        </Link>
        </div>
      </div>
    </main>
  );
}