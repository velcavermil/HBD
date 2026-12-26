import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ArrowRight } from 'lucide-react';

export default function GalleryScene({ photos, onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});
  const isDraggingRef = useRef(false);

  const currentPhoto = photos[currentIndex];
  const tiltAngle = currentIndex % 2 === 0 ? -2.5 : 2.5;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleDragEnd = (_, info) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold) {
      handlePrev();
    }
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 80);
  };

  const handleImageError = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <motion.section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-5 pt-16 pb-12 text-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-md w-full flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 mb-1">
          Potret Cerita Kita
        </p>
        <h2 className="font-script text-3xl sm:text-4xl font-bold text-rose-600 mb-2">
          Galeri Kenangan
        </h2>
        <p className="text-xs text-rose-800/70 mb-6">
          Geser foto ke samping atau ketuk untuk memperbesar
        </p>

        {/* Area Polaroid + Tombol Navigasi Desktop */}
        <div className="relative flex items-center justify-center w-full">
          {/* Tombol Prev (Desktop & Tap) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="hidden sm:flex absolute -left-3 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/90 text-rose-600 shadow-md border border-amber-300/60 hover:bg-rose-50 transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Kartu Polaroid Swipeable */}
          <div className="w-72 sm:w-80">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhoto.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragStart={() => {
                  isDraggingRef.current = true;
                }}
                onDragEnd={handleDragEnd}
                onClick={() => {
                  if (!isDraggingRef.current) setSelectedPhoto(currentPhoto);
                }}
                initial={{ opacity: 0, scale: 0.9, rotate: tiltAngle * -1 }}
                animate={{ opacity: 1, scale: 1, rotate: tiltAngle }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="cursor-grab active:cursor-grabbing rounded-lg bg-white p-3.5 pb-6 shadow-xl border border-pink-100 select-none"
              >
                {/* Frame Foto */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-pink-50">
                  {!brokenImages[currentPhoto.id] ? (
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.caption}
                      loading="lazy"
                      onError={() => handleImageError(currentPhoto.id)}
                      className="h-full w-full object-cover pointer-events-none"
                    />
                  ) : (
                    /* Fallback cantik jika file foto belum dimasukkan ke public/photos */
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-pink-100 to-rose-200 p-4 text-rose-600">
                      <span className="text-3xl mb-2">📷</span>
                      <p className="text-xs font-medium">
                        Taruh foto di <code className="bg-white/70 px-1 rounded">public{currentPhoto.src}</code>
                      </p>
                    </div>
                  )}

                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-xs">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Caption Tulisan Tangan Polaroid */}
                <div className="mt-4 px-1">
                  <p className="font-script text-2xl text-rose-800 leading-snug">
                    {currentPhoto.caption}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-wider uppercase text-amber-600/80">
                    {currentPhoto.date} ({currentIndex + 1}/{photos.length})
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tombol Next (Desktop & Tap) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="hidden sm:flex absolute -right-3 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/90 text-rose-600 shadow-md border border-amber-300/60 hover:bg-rose-50 transition"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Tombol Navigasi Bawah Khusus HP + Indikator Foto */}
        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-rose-600 shadow-xs border border-amber-300/60"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex gap-1.5">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Pilih foto ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'w-6 bg-rose-500' : 'w-2 bg-pink-300'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-rose-600 shadow-xs border border-amber-300/60"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Lanjut ke Penutup */}
        <button
          type="button"
          onClick={onNext}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-300/60 border border-amber-200/50 hover:brightness-105 active:scale-95 transition"
        >
          Lanjut ke Penutup 💖
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Modal Lightbox untuk Memperbesar Foto */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/75 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-xl bg-white p-4 pb-6 shadow-2xl border-2 border-[#D4AF37]/60"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Tutup foto"
                className="absolute -top-3.5 -right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white shadow-md hover:bg-rose-600"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-hidden rounded-md bg-pink-50 max-h-[65vh]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mt-4 font-script text-2xl text-rose-700 text-center">
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}