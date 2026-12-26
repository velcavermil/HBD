import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight } from 'lucide-react';

const BALLOONS = [
  { id: 1, left: '10%', color: 'from-pink-300 to-rose-400', delay: 0.1, duration: 6.5 },
  { id: 2, left: '26%', color: 'from-amber-200 to-amber-400', delay: 0.6, duration: 7.2 },
  { id: 3, left: '48%', color: 'from-white to-pink-200', delay: 0.2, duration: 6.8 },
  { id: 4, left: '70%', color: 'from-rose-300 to-pink-500', delay: 0.8, duration: 7.5 },
  { id: 5, left: '86%', color: 'from-amber-300 to-yellow-500', delay: 0.4, duration: 6.9 },
];

export default function GreetingScene({ title, subtitle, onNext }) {
  const words = title.split(' ');

  useEffect(() => {
    // Confetti perayaan dari sisi kiri dan kanan
    const colors = ['#F472B6', '#FB7185', '#D4AF37', '#FFFFFF', '#FBCFE8'];
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.65 },
      colors,
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-6 text-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5 }}
    >
      {/* Balon naik dari bawah layar */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        {BALLOONS.map((balloon) => (
          <motion.div
            key={balloon.id}
            style={{ left: balloon.left }}
            initial={{ y: '110vh', opacity: 0.9 }}
            animate={{ y: '-25vh', x: [0, 12, -12, 0] }}
            transition={{
              y: { duration: balloon.duration, delay: balloon.delay, ease: 'easeOut' },
              x: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute flex flex-col items-center"
          >
            <div
              className={`h-14 w-11 rounded-full bg-gradient-to-br ${balloon.color} shadow-md border border-white/60`}
            />
            <div className="h-10 w-[1.5px] bg-amber-400/60" />
          </motion.div>
        ))}
      </div>

      {/* Konten Ucapan Utama */}
      <div className="relative z-10 max-w-md">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="mb-4 inline-block rounded-full bg-white/80 px-4 py-1 text-xs font-semibold tracking-wider text-amber-600 border border-amber-300/60 shadow-xs"
        >
          🎉 HAPPY BIRTHDAY 🎉
        </motion.span>

        {/* Teks muncul kata per kata */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-script text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-rose-600 drop-shadow-xs flex flex-wrap justify-center gap-x-3 gap-y-1"
        >
          {words.map((word, index) => (
            <motion.span key={index} variants={wordVariants} className="inline-block">
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: words.length * 0.2 + 0.35, duration: 0.7 }}
          className="mt-5 text-base sm:text-lg text-rose-900/80 leading-relaxed"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: words.length * 0.2 + 0.75, duration: 0.6 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-300/60 border border-amber-200/50 hover:brightness-105 active:scale-95 transition"
          >
            Tiup Lilin Ulang Tahun 🎂
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}