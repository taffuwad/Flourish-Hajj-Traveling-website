import { forwardRef, useImperativeHandle, useRef } from 'react';
import { gsap, RM } from '../hooks/useEnv.js';
import { PAGE_NAMES } from '../data/content.js';
import { PlaneGlyph } from './FlipLink.jsx';

/* The Boarding Pass Tear (Mayer, Flourish pass): navy perforated panel,
   cream pass DAC -> PAGE, barcode, plane arc, DEPARTING stamp.
   Interruptible: a second navigation mid-wipe retargets the covered swap. */
const BoardingWipe = forwardRef(function BoardingWipe(_, ref) {
  const root = useRef(null);
  const state = useRef({ transitioning: false, pending: null });

  useImperativeHandle(ref, () => {
    const api = {
      run(name, swap) {
        const st = state.current;
        if (RM) { swap(name); return; }
        if (st.transitioning) { st.pending = { name, swap }; return; }
        st.transitioning = true;
        const wipe = root.current;
        const panel = wipe.querySelector('.panel');
        const pass = wipe.querySelector('.pass');
        const stamp = wipe.querySelector('.stamp');
        wipe.querySelector('#passDest').textContent = (PAGE_NAMES[name] || name).toUpperCase();
        wipe.querySelector('#passDest2').textContent = PAGE_NAMES[name] || name;
        wipe.style.visibility = 'visible';
        wipe.style.pointerEvents = 'auto';
        const tl = gsap.timeline({ onComplete: () => {
          st.transitioning = false;
          wipe.style.visibility = 'hidden';
          wipe.style.pointerEvents = 'none';
          if (st.pending) { const p = st.pending; st.pending = null; api.run(p.name, p.swap); }
        } });
        tl.set(panel, { xPercent: 101 })
          .set(pass, { opacity: 0, y: 30, rotate: -2 })
          .set(stamp, { opacity: 0, scale: 2.2 })
          .to(panel, { xPercent: 0, duration: 0.45, ease: 'power3.inOut' })
          .to(pass, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, '-=.12')
          .add(() => {
            const arc = wipe.querySelector('#passArc');
            const pl = wipe.querySelector('#passPlane');
            const len = arc.getTotalLength();
            const o = { t: 0 };
            gsap.to(o, { t: 1, duration: 0.55, ease: 'power2.inOut', onUpdate: () => {
              const pt = arc.getPointAtLength(o.t * len);
              const pt2 = arc.getPointAtLength(Math.min(len, o.t * len + 3));
              pl.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI})`);
            } });
          })
          .to(stamp, { opacity: 1, scale: 1, duration: 0.28, ease: 'power4.in' }, '+=.18')
          .add(() => {
            if (st.pending) { const p = st.pending; st.pending = null; p.swap(p.name); }
            else swap(name);
          })
          .to(pass, { opacity: 0, y: -24, duration: 0.3, ease: 'power2.in' }, '+=.12')
          .to(panel, { xPercent: -101, duration: 0.5, ease: 'power3.inOut' }, '-=.1');
      },
    };
    return api;
  });

  return (
    <div id="wipe" ref={root} aria-hidden="true">
      <div className="panel" />
      <div className="pass">
        <div className="prow"><span>Flourish · Boarding Pass</span><span>Gate FL</span></div>
        <div className="route">DAC <em>→</em> <span id="passDest">HOME</span></div>
        <div className="nb">Now boarding → <span id="passDest2">Home</span></div>
        <svg viewBox="0 0 500 60" width="100%" height="52">
          <path id="passArc" d="M8 48 C 160 4, 340 4, 492 40" fill="none" stroke="#D6A443" strokeWidth="2.5" strokeDasharray="6 7" />
          <g id="passPlane"><PlaneGlyph fill="#0A2540" scale={1.5} /></g>
        </svg>
        <div className="barcode" id="barcode">
          {Array.from({ length: 42 }, (_, i) => <i key={i} style={{ width: `${(i * 7) % 3 + 1}px` }} />)}
        </div>
        <div className="stamp">DEPARTING</div>
      </div>
    </div>
  );
});

export default BoardingWipe;
