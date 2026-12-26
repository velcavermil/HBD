import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles } from 'lucide-react';

const CANDLE_POSITIONS = [75, 105, 135, 165, 195];

export default function CakeScene({ onNext }) {
  // 5 lilin menyala di awal
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [isBlowing, setIsBlowing] = useState(false);

  const allOut = candlesLit.every((lit) => !lit);

  const handleBlowCandles = () => {
    if (isBlowing || allOut) return;
    setIsBlowing(true);

    // Padamkan api lilin satu per satu secara berurutan
    CANDLE_POSITIONS.forEach((_, idx) => {
      setTimeout(() => {
        setCandlesLit((prev) => {
          const updated = [...prev];
          updated[idx] = false;
          return updated;
        });

        // Saat lilin terakhir padam, ledakkan confetti
        if (idx === CANDLE_POSITIONS.length - 1) {
          setTimeout(() => {
            confetti({
              particleCount: 90,
              spread: 80,
              origin: { y: 0.55 },
              colors: ['#F472B6', '#D4AF37', '#FFFFFF', '#FB7185', '#FDE68A'],
            });
          }, 150);
        }
      }, idx * 240);
    });
  };

  return (
    <motion.section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-md w-full flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 mb-2">
          Waktunya Permohonan
        </p>
        <h2 className="font-script text-3xl sm:text-4xl font-bold text-rose-600 mb-6">
          {allOut ? 'Yeay! Lilinnya Sudah Padam' : 'Tutup Matamu & Tiup Lilinnya'}
        </h2>

        {/* Kue Ulang Tahun SVG Kustom (Klik kue juga bisa meniup lilin) */}
        <motion.div
          onClick={handleBlowCandles}
          whileTap={{ scale: 0.97 }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleBlowCandles()}
          aria-label="Kue ulang tahun, ketuk untuk meniup lilin"
          className="cursor-pointer select-none my-2"
        >
          <svg
            viewBox="0 0 270 250"
            className="w-64 sm:w-72 h-auto drop-shadow-xl"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Piring Kue Emas & Putih */}
            <ellipse cx="135" cy="226" rx="118" ry="14" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="2.5" />
            <ellipse cx="135" cy="223" rx="102" ry="9" fill="#FCE7F3" />

            {/* Layer Bawah Kue (Pink Pastel) */}
            <rect x="42" y="152" width="186" height="68" rx="16" fill="#F9A8D4" />
            <rect x="42" y="182" width="186" height="10" fill="#FFFDF9" opacity="0.85" />
            {/* Hiasan Mutiara Emas Bawah */}
            {[58, 80, 102, 124, 146, 168, 190, 212].map((cx) => (
              <circle key={cx} cx={cx} cy="215" r="3.5" fill="#D4AF37" />
            ))}

            {/* Layer Atas Kue (Putih Krem Lembut) */}
            <rect x="64" y="96" width="142" height="60" rx="14" fill="#FFFDF9" stroke="#FBCFE8" strokeWidth="2" />

            {/* Lelehan Krim Pink di Atas */}
            <path
              d="M64 108 Q64 96 78 96 L192 96 Q206 96 206 108 L206 118 Q198 128 190 118 Q182 108 174 122 Q166 134 158 120 Q150 108 142 124 Q135 136 127 120 Q119 108 111 122 Q103 134 95 118 Q87 108 79 120 Q71 128 64 118 Z"
              fill="#F472B6"
            />

            {/* 5 Lilin + Api Berkedip */}
            {CANDLE_POSITIONS.map((x, index) => {
              const isLit = candlesLit[index];
              return (
                <g key={x}>
                  {/* Batang Lilin */}
                  <rect x={x - 4} y="56" width="8" height="40" rx="3" fill="#FFF1F2" stroke="#D4AF37" strokeWidth="1.2" />
                  <line x1={x - 3} y1="68" x2={x + 3} y2="64" stroke="#F472B6" strokeWidth="2" />
                  <line x1={x - 3} y1="80" x2={x + 3} y2="76" stroke="#F472B6" strokeWidth="2" />

                  {/* Sumbu */}
                  <line x1={x} y1="50" x2={x} y2="56" stroke="#78350F" strokeWidth="1.5" />

                  {/* Api Lilin */}
                  {isLit ? (
                    <motion.g
                      animate={{
                        scaleY: [1, 1.18, 0.92, 1.1, 1],
                        scaleX: [1, 0.92, 1.08, 0.95, 1],
                        rotate: [-2, 3, -3, 2, -2],
                      }}
                      transition={{
                        duration: 0.9 + index * 0.12,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ transformOrigin: `${x}px 50px` }}
                    >
                      {/* Cahaya Luar Api */}
                      <path
                        d={`M${x} 28 C${x + 9} 38, ${x + 8} 49, ${x} 50 C${x - 8} 49, ${x - 9} 38, ${x} 28 Z`}
                        fill="#F59E0B"
                        opacity="0.9"
                      />
                      {/* Inti Api Terang */}
                      <path
                        d={`M${x} 35 C${x + 4.5} 41, ${x + 4} 48, ${x} 49 C${x - 4} 48, ${x - 4.5} 41, ${x} 35 Z`}
                        fill="#FEF08A"
                      />
                    </motion.g>
                  ) : (
                    /* Kepulan Asap Tipis Setelah Padam */
                    <motion.circle
                      cx={x}
                      cy={44}
                      r="3"
                      fill="#9CA3AF"
                      initial={{ opacity: 0.7, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -18, scale: 1.8 }}
                      transition={{ duration: 0.9 }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Tombol Interaktif atau Teks Make a Wish */}
        <div className="mt-4 min-h-28 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!allOut ? (
              <motion.button
                key="blow-btn"
                type="button"
                onClick={handleBlowCandles}
                disabled={isBlowing}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="rounded-full bg-white/90 px-7 py-3 text-sm font-semibold text-rose-600 shadow-md border border-[#D4AF37]/70 hover:bg-rose-50 active:scale-95 transition disabled:opacity-60"
              >
                {isBlowing ? 'Fuuuhhh... 🌬️' : 'Ketuk untuk Tiup Lilin 🌬️'}
              </motion.button>
            ) : (
              <motion.div
                key="wish-box"
                initial={{ opacity: 0, scale: 0.85, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 15 }}
                className="flex flex-col items-center"
              >
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white/85 px-6 py-3 border border-amber-300 shadow-sm mb-6">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  <span className="font-script text-2xl sm:text-3xl font-bold text-rose-600">
                    Make a wish ya! ✨
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-300/60 border border-amber-200/50 hover:brightness-105 active:scale-95 transition"
                >
                  Baca Surat Untukmu 💌
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}