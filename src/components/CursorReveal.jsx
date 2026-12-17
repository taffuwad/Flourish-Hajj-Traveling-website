import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react';
import { RM } from '../hooks/useEnv.js';
import { img } from '../data/content.js';

/* Destination cursor-follow arch image (Mayer): Motion springs, velocity
   tilt, viewport-clamped, off on touch / reduced motion.
   `active` is an image filename in /images, or null. */
export default function CursorReveal({ active }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.6 });
  const vx = useVelocity(sx);
  const rotate = useTransform(vx, [-900, 900], [-11, 11]);
  const [fine] = useState(() => typeof window !== 'undefined'
    && window.matchMedia('(pointer:fine)').matches && !RM);

  useEffect(() => {
    if (!fine) return undefined;
    const move = (e) => {
      x.set(Math.max(110, Math.min(window.innerWidth - 110, e.clientX)));
      y.set(Math.max(140, Math.min(window.innerHeight - 140, e.clientY)));
    };
    document.addEventListener('mousemove', move);
    return () => document.removeEventListener('mousemove', move);
  }, [fine, x, y]);

  if (!fine) return null;
  return (
    <motion.div id="cursorImg" aria-hidden="true"
      style={{ left: sx, top: sy, rotate, x: '-50%', y: '-55%' }}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.9 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}>
      <img alt="" src={active ? img(active) : undefined} />
    </motion.div>
  );
}
