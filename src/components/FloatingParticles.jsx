import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 1, icon: '♥', left: '8%', size: 'text-sm', duration: 11, delay: 0, color: 'text-pink-300/70' },
  { id: 2, icon: '✦', left: '20%', size: 'text-xs', duration: 14, delay: 2, color: 'text-amber-400/70' },
  { id: 3, icon: '♥', left: '35%', size: 'text-base', duration: 12, delay: 4, color: 'text-rose-300/60' },
  { id: 4, icon: '✦', left: '52%', size: 'text-sm', duration: 15, delay: 1, color: 'text-amber-300/80' },
  { id: 5, icon: '♥', left: '68%', size: 'text-xs', duration: 10, delay: 3, color: 'text-pink-400/60' },
  { id: 6, icon: '✦', left: '82%', size: 'text-base', duration: 13, delay: 5, color: 'text-amber-400/60' },
  { id: 7, icon: '♥', left: '92%', size: 'text-sm', duration: 12, delay: 2.5, color: 'text-rose-300/70' },
];

export default function FloatingParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {PARTICLES.map((item) => (
        <motion.span
          key={item.id}
          className={`absolute -bottom-8 select-none ${item.size} ${item.color}`}
          style={{ left: item.left }}
          animate={{
            y: ['0vh', '-112vh'],
            x: [0, 14, -14, 0],
            opacity: [0, 0.85, 0.85, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {item.icon}
        </motion.span>
      ))}
    </div>
  );
}