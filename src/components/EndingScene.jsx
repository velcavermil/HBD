import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';

export default function EndingScene({
  closingMessage,
  senderName,
  secretMessage,
  onRestart,
}) {
  const [revealed, setRevealed] = useState(false);

  const handleHeartClick = () => {
    setRevealed(true);

    // Confetti berbentuk hati + warna pink & emas
    try {
      const heartShape = confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
      });

      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.55 },
        shapes: [heartShape],
        colors: ['#EC4899', '#F43F5E', '#D4AF37', '#FB7185'],
        scalar: 1.35,
      });
    } catch {
      confetti({
        particleCount: 60,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#EC4899', '#F43F5E', '#D4AF37'],
      });
    }
  };

  return (
    <motion.section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-md w-full rounded-3xl bg-white/85 p-8 sm:p-10 shadow-xl border border-[#D4AF37]/60 backdrop-blur-md">
        {/* Hati Berdetak (Interaktif untuk Kejutan Rahasia) */}
        <div className="flex flex-col items-center mb-5">
          <motion.button
            type="button"
            onClick={handleHeartClick}
            whileTap={{ scale: 0.85 }}
            animate={{ scale: [1, 1.16, 1, 1.22, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            aria-label="Ketuk hati untuk kejutan rahasia"
            className="cursor-pointer select-none text-5xl sm:text-6xl drop-shadow-md focus:outline-none"
          >
            💖
          </motion.button>
          <span className="mt-2 text-[11px] font-medium text-amber-600/90">
            {revealed ? 'Kejutan terbuka! ✨' : '(Ketuk hatinya untuk kejutan kecil)'}
          </span>
        </div>

        {/* Kalimat Penutup */}
        <p className="text-base sm:text-lg leading-relaxed text-rose-950/85">
          {closingMessage}
        </p>

        {/* Tanda Tangan */}
        <div className="mt-7 pt-5 border-t border-pink-100">
          <p className="font-script text-2xl sm:text-3xl font-bold text-rose-600">
            - {senderName}
          </p>
        </div>

        {/* Kejutan Pesan Rahasia */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className="mt-6 rounded-2xl bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 p-4 border border-[#D4AF37]/60 text-sm text-rose-800 font-medium shadow-xs"
            >
              {secretMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tombol Ulangi dari Awal */}
      <button
        type="button"
        onClick={onRestart}
        className="mt-7 inline-flex items-center gap-1.5 text-xs font-medium text-rose-700/75 hover:text-rose-700 transition"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Putar ulang dari awal
      </button>
    </motion.section>
  );
}