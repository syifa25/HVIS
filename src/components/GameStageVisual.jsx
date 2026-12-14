import React from 'react';

export default function GameStageVisual({
  characterType,
  hostName,
  hostRole,
  sceneTheme,
  expression = 'neutral', // 'neutral' | 'happy' | 'awkward' | 'annoyed'
  gestureText
}) {
  const sceneBg =
    sceneTheme === 'friend'
      ? 'from-[#E6EFE4] via-[#F3F6EE] to-[#E2D8C3]'
      : sceneTheme === 'neighbor'
      ? 'from-[#F5EBD6] via-[#FAF6EC] to-[#DCE4D5]'
      : 'from-[#E9E4D8] via-[#F7F3E8] to-[#D9E2D4]';

  const outfitColor =
    characterType === 'gibran'
      ? '#285541'
      : characterType === 'bu_oliv'
      ? '#9A5B47'
      : '#4A5D4E';

  const badgeStyle =
    expression === 'happy'
      ? 'bg-[#DDE8D8] text-[#285541] border-[#BFD4B7]'
      : expression === 'awkward'
      ? 'bg-[#F7ECD8] text-[#8A6218] border-[#E6D4B3]'
      : expression === 'annoyed'
      ? 'bg-[#EEDBD2] text-[#9A3B2B] border-[#DFC4B8]'
      : 'bg-white/90 text-[#39483B] border-[#DCE4D8]';

  // Kelas animasi kepala berdasarkan ekspresi saat ini
  const headAnimationClass =
    expression === 'happy'
      ? 'anim-char-happy'
      : expression === 'annoyed'
      ? 'anim-char-annoyed'
      : expression === 'awkward'
      ? 'anim-char-awkward'
      : 'anim-char-idle';

  return (
    <div
      className={`relative w-full rounded-2xl bg-gradient-to-b ${sceneBg} border border-[#DCE4D8] overflow-hidden p-4 sm:p-5 mb-5`}
    >
      {/* Dekorasi Latar Ruangan */}
      <div className="absolute top-4 left-6 w-16 h-20 rounded-lg bg-[#FFFDF7]/70 border-2 border-[#C8D1C2] hidden sm:grid grid-cols-2 gap-1 p-1">
        <div className="bg-[#CFE0D4]/60 rounded-sm" />
        <div className="bg-[#CFE0D4]/60 rounded-sm" />
        <div className="bg-[#CFE0D4]/60 rounded-sm" />
        <div className="bg-[#CFE0D4]/60 rounded-sm" />
      </div>

      <div className="absolute top-6 right-8 w-20 h-12 rounded-md bg-[#FFFDF7]/80 border border-[#C8D1C2] hidden sm:flex items-center justify-center">
        <div className="w-12 h-6 bg-[#B9C9A4]/50 rounded-xs" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#C8B99E]/40 border-t border-[#C4B79E]/50" />

      {/* Konten Utama Panggung */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
        {/* Avatar SVG Beranimasi */}
        <div className="relative shrink-0">
          <svg
            key={expression} // Memicu ulang animasi setiap ekspresi berubah
            viewBox="0 0 160 150"
            className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-sm overflow-visible"
            aria-label={hostName}
          >
            {/* Badan / Baju (Napas pelan) */}
            <g className="anim-char-idle">
              <path
                d="M35 148 C35 112, 125 112, 125 148 Z"
                fill={outfitColor}
              />
              <path d="M66 112 L80 128 L94 112 Z" fill="#F9F6EB" />
              <rect x="70" y="94" width="20" height="22" rx="8" fill="#E8B996" />
            </g>

            {/* Grup Kepala + Ekspresi (Mengangguk / Menggeleng / Miring) */}
            <g className={headAnimationClass}>
              {/* Kepala */}
              <circle cx="80" cy="66" r="34" fill="#F2C6A0" />

              {/* Gaya Rambut / Kerudung */}
              {characterType === 'gibran' && (
                <path
                  d="M46 62 C46 32, 114 32, 114 62 C110 46, 94 42, 80 44 C64 42, 50 48, 46 62 Z"
                  fill="#262B27"
                />
              )}
              {characterType === 'bu_oliv' && (
                <>
                  <path
                    d="M42 68 C42 28, 118 28, 118 68 L122 118 L38 118 Z"
                    fill="#D68C72"
                    opacity="0.35"
                  />
                  <path
                    d="M45 64 C45 30, 115 30, 115 64 C110 42, 50 42, 45 64 Z"
                    fill="#3B2E2A"
                  />
                </>
              )}
              {characterType === 'paman_windah' && (
                <>
                  <path
                    d="M46 60 C48 33, 112 33, 114 60 C106 44, 54 44, 46 60 Z"
                    fill="#4E5450"
                  />
                  <rect
                    x="57"
                    y="58"
                    width="18"
                    height="12"
                    rx="3"
                    fill="none"
                    stroke="#2C332E"
                    strokeWidth="2"
                  />
                  <rect
                    x="85"
                    y="58"
                    width="18"
                    height="12"
                    rx="3"
                    fill="none"
                    stroke="#2C332E"
                    strokeWidth="2"
                  />
                  <line
                    x1="75"
                    y1="63"
                    x2="85"
                    y2="63"
                    stroke="#2C332E"
                    strokeWidth="2"
                  />
                </>
              )}

              {/* Alis */}
              {expression === 'annoyed' ? (
                <>
                  <line x1="60" y1="53" x2="73" y2="57" stroke="#2B2623" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="100" y1="53" x2="87" y2="57" stroke="#2B2623" strokeWidth="2.5" strokeLinecap="round" />
                </>
              ) : expression === 'awkward' ? (
                <>
                  <line x1="60" y1="55" x2="73" y2="53" stroke="#2B2623" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="87" y1="53" x2="100" y2="56" stroke="#2B2623" strokeWidth="2.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="60" y1="54" x2="73" y2="54" stroke="#2B2623" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="87" y1="54" x2="100" y2="54" stroke="#2B2623" strokeWidth="2.2" strokeLinecap="round" />
                </>
              )}

              {/* Mata Berkedip Alami */}
              <g className="anim-eye-blink">
                <circle cx="66" cy="64" r="3.2" fill="#232624" />
                <circle cx="94" cy="64" r="3.2" fill="#232624" />
              </g>

              {/* Rona Pipi saat Tersenyum */}
              {expression === 'happy' && (
                <>
                  <circle cx="57" cy="72" r="4.5" fill="#E38B75" opacity="0.45" />
                  <circle cx="103" cy="72" r="4.5" fill="#E38B75" opacity="0.45" />
                </>
              )}

              {/* Mulut */}
              {expression === 'happy' && (
                <path
                  d="M67 76 Q80 90 93 76"
                  fill="none"
                  stroke="#232624"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              )}
              {expression === 'awkward' && (
                <>
                  <path
                    d="M70 80 Q80 77 90 81"
                    fill="none"
                    stroke="#232624"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M108 46 C108 46, 112 52, 108 55 C104 52, 108 46, 108 46 Z"
                    fill="#6BA4B8"
                  />
                </>
              )}
              {expression === 'annoyed' && (
                <path
                  d="M70 83 Q80 74 90 83"
                  fill="none"
                  stroke="#232624"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              )}
              {expression === 'neutral' && (
                <path
                  d="M71 79 Q80 83 89 79"
                  fill="none"
                  stroke="#232624"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Gestur Tangan */}
            {expression === 'happy' && (
              <circle cx="122" cy="122" r="9" fill="#F2C6A0" className="anim-char-happy" />
            )}
            {expression === 'awkward' && (
              <circle cx="112" cy="86" r="8" fill="#F2C6A0" className="anim-char-awkward" />
            )}
            {expression === 'annoyed' && (
              <rect x="52" y="128" width="56" height="10" rx="5" fill="#E8B996" />
            )}
          </svg>
        </div>

        {/* Info Karakter & Indikator Gestur */}
        <div className="text-center sm:text-left max-w-md">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-md bg-[#285541] text-white text-xs font-bold">
              {hostName}
            </span>
            <span className="text-xs font-medium text-[#5C665B]">
              {hostRole}
            </span>
          </div>

          <div
            className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold transition-all duration-300 ${badgeStyle}`}
          >
            {gestureText || `${hostName} menunggu responsmu...`}
          </div>
        </div>
      </div>
    </div>
  );
}