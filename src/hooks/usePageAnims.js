import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, RM, splitEl, splitWords } from './useEnv.js';

/* Mayer scroll system for the mounted page only: split headlines
   (chars Latin / words Bangla), data-reveal, data-clip, data-count,
   data-para(-x), route-line draw. gsap.context revert on unmount. */
export function usePageAnims(deps = []) {
  useLayoutEffect(() => {
    if (RM) return undefined;
    let cancelled = false;
    let ctx = null;
    const build = () => {
      if (cancelled) return;
      const bn = document.documentElement.lang === 'bn';
      ctx = gsap.context(() => {
        document.querySelectorAll('.split').forEach((el) => {
          const units = bn ? splitWords(el) : splitEl(el);
          if (!units.length) return;
          gsap.fromTo(units, { yPercent: 110, rotate: bn ? 0 : 4, opacity: 0 },
            { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9,
              stagger: bn ? 0.05 : 0.03, ease: 'power4.out',
              scrollTrigger: { trigger: el, start: 'top 92%' } });
        });
        document.querySelectorAll('[data-reveal],.reveal').forEach((el) => {
          gsap.fromTo(el, { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 92%' } });
        });
        document.querySelectorAll('[data-clip],.clip-reveal').forEach((el) => {
          gsap.fromTo(el, { clipPath: 'inset(12% 8% 12% 8% round 26px)', opacity: 0.4 },
            { clipPath: 'inset(0% 0% 0% 0% round 26px)', opacity: 1, duration: 1.15,
              ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
          const image = el.querySelector('img');
          if (image) gsap.fromTo(image, { scale: 1.22 },
            { scale: 1, duration: 1.4, ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 90%' } });
        });
        document.querySelectorAll('[data-count]').forEach((el) => {
          const end = parseFloat(el.dataset.count);
          const dec = parseInt(el.dataset.dec || '0', 10);
          const o = { v: 0 };
          gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 94%' },
            onUpdate: () => { el.textContent = o.v.toFixed(dec); } });
        });
        document.querySelectorAll('[data-para]').forEach((el) => {
          gsap.to(el, { y: parseFloat(el.dataset.para), ease: 'none',
            scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
        });
        document.querySelectorAll('[data-para-x]').forEach((el) => {
          gsap.to(el, { x: parseFloat(el.dataset.paraX), ease: 'none',
            scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
        });
        document.querySelectorAll('[data-parallax]').forEach((image) => {
          gsap.fromTo(image, { yPercent: -4 }, { yPercent: 4, ease: 'none',
            scrollTrigger: { trigger: image.closest('.card,.arch,.phero') || image,
              start: 'top bottom', end: 'bottom top', scrub: 1 } });
        });
        document.querySelectorAll('.route-line .rl').forEach((p) => {
          gsap.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.8,
            scrollTrigger: { trigger: p, start: 'top 96%' } });
        });
      });
      ScrollTrigger.refresh();
    };
    if (document.fonts && document.fonts.load) {
      let started = false;
      const start = () => { if (!started) { started = true; build(); } };
      Promise.all([
        document.fonts.load('500 60px "PP Neue Montreal"'),
        document.fonts.load('600 60px "Hind Siliguri"'),
      ]).then(start).catch(start);
      setTimeout(start, 3000);
    } else build();
    return () => { cancelled = true; if (ctx) ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
