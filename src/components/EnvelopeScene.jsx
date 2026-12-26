import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EnvelopeScene({ recipientName, onStartAudio, onComplete }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    // Memicu pemutaran musik tepat saat user mengklik amplop
    onStartAudio();
    setIsOpen(true);

    // Lanjut otomatis ke Scene 3 setelah animasi surat meluncur & membesar selesai
    setTimeout(() => {
      onComplete();
    }, 1850);
  };

  return (
    <motion.section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-6 text-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
    >
      {/* Label kecil di atas amplop */}
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: isOpen ? 0 : 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-xs font-semibold tracking-[0.22em] uppercase text-amber-600/90"
      >
        Spesial Untuk {recipientName}
      </motion.p>

      {/* Container Amplop 3D */}
      <div
        onClick={handleOpenEnvelope}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpenEnvelope()}
        aria-label="Ketuk untuk membuka amplop"
        className="relative cursor-pointer select-none focus:outline-none"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          animate={!isOpen ? { y: [0, -6, 0] } : { y: 20 }}
          transition={{ duration: 3, repeat: isOpen ? 0 : Infinity, ease: 'easeInOut' }}
          className="relative h-52 w-76 sm:h-60 sm:w-88 rounded-2xl bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 border-2 border-[#D4AF37]/60 gold-shadow"
        >
          {/* Kertas Surat di Dalam Amplop (Scene 2: meluncur keluar ke atas) */}
          <motion.div
            initial={{ y: 0, scale: 0.92 }}
            animate={
              isOpen
                ? { y: -115, scale: 1.03 }
                : { y: 0, scale: 0.92 }
            }
            transition={{
              delay: isOpen ? 0.35 : 0,
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-4 top-3 h-44 rounded-xl bg-[#FFFDF9] p-4 shadow-md border border-amber-200/80 flex flex-col items-center justify-center z-10"
          >
            <span className="text-2xl mb-1">✨</span>
            <p className="font-script text-2xl text-rose-600">Untukmu...</p>
            <div className="mt-2 h-1.5 w-24 rounded-full bg-pink-100" />
            <div className="mt-1.5 h-1.5 w-16 rounded-full bg-amber-100" />
          </motion.div>

          {/* Tutup Amplop Atas (3D Flip) */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: 'top center',
              clipPath: 'polygon(0 0, 50% 62%, 100% 0)',
              zIndex: isOpen ? 5 : 30,
            }}
            className="absolute inset-0 rounded-t-2xl bg-gradient-to-b from-rose-300 to-pink-300 border-t-2 border-[#D4AF37]"
          />

          {/* Lipatan Kiri & Kanan Amplop */}
          <div
            style={{ clipPath: 'polygon(0 0, 52% 52%, 0 100%)' }}
            className="absolute inset-0 rounded-l-2xl bg-pink-200/95 z-20 pointer-events-none"
          />
          <div
            style={{ clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)' }}
            className="absolute inset-0 rounded-r-2xl bg-rose-200/95 z-20 pointer-events-none"
          />

          {/* Lipatan Bawah Amplop */}
          <div
            style={{ clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)' }}
            className="absolute inset-0 rounded-b-2xl bg-gradient-to-t from-pink-300 to-pink-200 z-20 border-b-2 border-[#D4AF37]/60 pointer-events-none"
          />

          {/* Segel Lilin Emas + Hati di Tengah */}
          <motion.div
            animate={isOpen ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-[#D4AF37] to-amber-500 shadow-lg border-2 border-white/80"
          >
            <span className="text-white text-xl drop-shadow">♥</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Teks Instruksi Berdenyut Halus (Scene 1) */}
      <motion.div
        animate={
          isOpen
            ? { opacity: 0, y: 10 }
            : { opacity: [0.65, 1, 0.65], scale: [0.98, 1.03, 0.98] }
        }
        transition={{ duration: 2, repeat: isOpen ? 0 : Infinity, ease: 'easeInOut' }}
        className="mt-10"
      >
        <button
          type="button"
          onClick={handleOpenEnvelope}
          className="rounded-full bg-white/80 px-6 py-2.5 text-sm font-medium text-rose-700 shadow-sm border border-amber-300/70 backdrop-blur-sm hover:bg-white transition"
        >
          Ketuk untuk membuka 💌
        </button>
      </motion.div>

      {/* Scene 2 Overlay: Surat Membesar Sampai Memenuhi Layar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.25, opacity: 0, borderRadius: '24px' }}
            animate={{ scale: 1, opacity: 1, borderRadius: '0px' }}
            transition={{ delay: 0.95, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-gradient-to-b from-[#FFFDF9] via-[#FFF5F7] to-[#FFE4EC] flex items-center justify-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0, 1, 0], scale: 1.1 }}
              transition={{ delay: 1.1, duration: 0.7 }}
              className="font-script text-3xl text-rose-500"
            >
              Membuka kejutan untukmu...
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}