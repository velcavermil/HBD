import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { BIRTHDAY_DATA } from './data/content';
import { useAudio } from './hooks/useAudio';
import FloatingParticles from './components/FloatingParticles';
import EnvelopeScene from './components/EnvelopeScene';
import GreetingScene from './components/GreetingScene';
import CakeScene from './components/CakeScene';
import LetterScene from './components/LetterScene';
import GalleryScene from './components/GalleryScene';
import EndingScene from './components/EndingScene';

const TOTAL_SCENES = 6;

export default function App() {
  // 0: Amplop (Scene 1 & 2)
  // 1: Ucapan (Scene 3)
  // 2: Kue (Scene 4)
  // 3: Surat (Scene 5)
  // 4: Galeri (Scene 6)
  // 5: Penutup (Scene 7)
  const [sceneIndex, setSceneIndex] = useState(0);

  // Musik latar loop dengan volume awal 0.5
  const { isPlaying, play, toggle } = useAudio(BIRTHDAY_DATA.audioSrc, 0.5);

  const goNext = () => {
    setSceneIndex((prev) => Math.min(prev + 1, TOTAL_SCENES - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restart = () => {
    setSceneIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    // Otomatis menghormati pengaturan prefers-reduced-motion di perangkat user
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-dvh w-full bg-gradient-to-b from-[#FFF5F7] via-[#FFE4EC] to-[#FADADD] text-rose-950 overflow-x-hidden">
        {/* Partikel Hati & Bintang Melayang */}
        <FloatingParticles />

        {/* Progress Dots Kecil di Kiri Atas */}
        <div
          className="fixed top-5 left-5 z-50 flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-2 backdrop-blur-md border border-amber-300/50 shadow-xs"
          aria-label="Progres halaman"
        >
          {Array.from({ length: TOTAL_SCENES }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => idx <= sceneIndex && setSceneIndex(idx)}
              disabled={idx > sceneIndex}
              aria-label={`Bagian ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === sceneIndex
                  ? 'w-5 bg-rose-500'
                  : idx < sceneIndex
                  ? 'w-2 bg-amber-400 cursor-pointer'
                  : 'w-2 bg-pink-200 cursor-default'
              }`}
            />
          ))}
        </div>

        {/* Tombol Play / Pause Musik Melayang di Pojok Kanan Atas */}
        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
          className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-rose-600 shadow-md border border-[#D4AF37]/70 backdrop-blur-md hover:bg-white active:scale-95 transition"
        >
          {isPlaying ? (
            <Volume2 className="h-5 w-5 animate-pulse" />
          ) : (
            <VolumeX className="h-5 w-5 text-rose-400" />
          )}
        </button>

        {/* Perpindahan Halus Antar Scene */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {sceneIndex === 0 && (
              <EnvelopeScene
                key="envelope"
                recipientName={BIRTHDAY_DATA.nickname}
                onStartAudio={play}
                onComplete={goNext}
              />
            )}

            {sceneIndex === 1 && (
              <GreetingScene
                key="greeting"
                title={BIRTHDAY_DATA.greetingTitle}
                subtitle={BIRTHDAY_DATA.greetingSubtitle}
                onNext={goNext}
              />
            )}

            {sceneIndex === 2 && (
              <CakeScene key="cake" onNext={goNext} />
            )}

            {sceneIndex === 3 && (
              <LetterScene
                key="letter"
                greeting={BIRTHDAY_DATA.letterGreeting}
                paragraphs={BIRTHDAY_DATA.letterParagraphs}
                onNext={goNext}
              />
            )}

            {sceneIndex === 4 && (
              <GalleryScene
                key="gallery"
                photos={BIRTHDAY_DATA.photos}
                onNext={goNext}
              />
            )}

            {sceneIndex === 5 && (
              <EndingScene
                key="ending"
                closingMessage={BIRTHDAY_DATA.closingMessage}
                senderName={BIRTHDAY_DATA.senderName}
                secretMessage={BIRTHDAY_DATA.secretMessage}
                onRestart={restart}
              />
            )}
          </AnimatePresence>
        </div>
      </main>
    </MotionConfig>
  );
}