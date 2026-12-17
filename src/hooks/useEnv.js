import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
try { gsap.registerPlugin(SplitText); } catch { /* fallback splitter used */ }

export const RM = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export { gsap, ScrollTrigger, SplitText };

let lenis = null;
export function initLenis() {
  if (lenis || RM) return lenis;
  lenis = new Lenis({
    duration: 1.3,
    easing: (t) => 1 - Math.pow(1 - t, 4) * (1 + 0.6 * t * (1 - t)), // Mayer skyEase
    wheelMultiplier: 0.95,
    touchMultiplier: 1.1,
    smoothWheel: true,
    syncTouch: false,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
export const getLenis = () => lenis;

/* Word split only for Bangla — character splitting breaks conjuncts. */
export function splitWords(el) {
  if (!el) return [];
  if (el._words) return el._words;
  try {
    const st = new SplitText(el, { type: 'words', wordsClass: 'st-word' });
    if (st.words && st.words.length) { el._words = st.words; return st.words; }
  } catch { /* fall through */ }
  el._words = [el];
  return el._words;
}

/* Per-character split for Latin display headlines (Mayer). */
export function splitEl(el) {
  if (!el) return [];
  if (el.dataset.splitDone) return [...el.querySelectorAll('.st-char')];
  el.dataset.splitDone = '1';
  try {
    const s = SplitText.create(el, { type: 'words,chars', charsClass: 'st-char', wordsClass: 'st-word' });
    if (s.chars && s.chars.length) return s.chars;
  } catch { /* fall through to custom splitter */ }
  const text = el.textContent;
  el.textContent = '';
  const out = [];
  [...text].forEach((ch) => {
    const sp = document.createElement('span');
    sp.className = 'st-char';
    sp.textContent = ch === ' ' ? ' ' : ch;
    el.appendChild(sp);
    out.push(sp);
  });
  return out;
}
