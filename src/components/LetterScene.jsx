import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

export default function LetterScene({ greeting, paragraphs, onNext }) {
  return (
    <motion.section
      className="relative min-h-dvh w-full px-5 pt-20 pb-16 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Kertas Surat Hangat */}
      <div className="w-full max-w-lg rounded-3xl bg-[#FFFDF9]/92 p-7 sm:p-10 shadow-xl border border-[#D4AF37]/50 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-pink-100 pb-4 mb-6">
          <h2 className="font-script text-3xl sm:text-4xl font-bold text-rose-600">
            {greeting}
          </h2>
          <Heart className="h-5 w-5 text-rose-400 fill-rose-400" />
        </div>

        {/* Paragraf muncul satu per satu saat masuk viewport (Scroll Reveal) */}
        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-rose-950/85">
          {paragraphs.map((text, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-left"
            >
              {text}
            </motion.p>
          ))}
        </div>

        {/* Tombol Lanjut ke Galeri Foto */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 pt-5 border-t border-pink-100 flex justify-center"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-300/60 border border-amber-200/50 hover:brightness-105 active:scale-95 transition"
          >
            Lihat Galeri Kenangan 📸
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}