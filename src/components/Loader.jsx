import { useEffect, useRef } from 'react';
import { gsap, RM } from '../hooks/useEnv.js';
import { PlaneGlyph } from './FlipLink.jsx';

/* The Take-Off Run (Mayer, Flourish): plane left->right along a gold dashed
   arc, altitude counter to 35,000 FT, FLOURISH wordmark split, Bangla sub,
   skip, clip reveal. Faster on session repeat. */
export default function Loader({ onDone }) {
  const ref = useRef(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      try { sessionStorage.setItem('flourish_seen', '1'); } catch { /* ignore */ }
      const el = ref.current;
      if (el && !RM) {
        gsap.to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'power3.inOut',
          onComplete: () => { el.style.display = 'none'; } });
      } else if (el) el.style.display = 'none';
      onDone();
    };
    ref.current._finish = finish;
    if (RM) { finish(); return undefined; }
    let repeat = false;
    try { repeat = !!sessionStorage.getItem('flourish_seen'); } catch { /* ignore */ }
    const dur = repeat ? 0.9 : 2.15;
    const path = ref.current.querySelector('#loadPath');
    const plane = ref.current.querySelector('#loadPlane');
    const altNum = ref.current.querySelector('#altNum');
    const len = path.getTotalLength();
    const o = { t: 0 };
    const alt = { v: 0 };
    const chars = ref.current.querySelectorAll('#loadWord .lw');
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(chars, { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.04, ease: 'power4.out' }, 0.25)
      .to(o, { t: 1, duration: dur, ease: 'power2.inOut', onUpdate: () => {
        const pt = path.getPointAtLength(o.t * len);
        const pt2 = path.getPointAtLength(Math.min(len, o.t * len + 3));
        const ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;
        plane.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang})`);
      } }, 0)
      .to(alt, { v: 35000, duration: dur, ease: 'power2.inOut', onUpdate: () => {
        altNum.textContent = Math.round(alt.v).toLocaleString('en-IN');
      } }, 0)
      .to(ref.current.querySelectorAll('.lcloud'), { x: -60, duration: dur, ease: 'none' }, 0)
      .fromTo(ref.current.querySelector('.bn'), { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.7)
      .to({}, { duration: 0.15 });
    const cap = setTimeout(finish, 2450);
    const key = () => finish();
    window.addEventListener('keydown', key, { once: true });
    return () => { clearTimeout(cap); window.removeEventListener('keydown', key); tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="loader" ref={ref} role="status" aria-label="Loading Flourish">
      <div className="lstage">
        <svg viewBox="0 0 860 220" width="100%" aria-hidden="true">
          <path id="loadPath" d="M20 185 C 260 185, 430 60, 840 30" fill="none" stroke="#D6A443" strokeWidth="3" strokeDasharray="7 9" strokeLinecap="round" />
          <line x1="10" y1="198" x2="850" y2="198" stroke="#0A2540" strokeWidth="2" opacity=".25" />
          <g className="lcloud" opacity=".8"><path d="M150 70 q14-18 34-8 q20-12 32 6 q14 2 10 14 l-76 0 q-12-4 0-12" fill="#E9F1F8" /></g>
          <g className="lcloud" opacity=".6"><path d="M560 120 q12-15 29-7 q17-10 27 5 q12 2 8 12 l-64 0 q-10-3 0-10" fill="#E9F1F8" /></g>
          <g id="loadPlane"><PlaneGlyph fill="#0A2540" scale={2.4} /></g>
        </svg>
        <h1 id="loadWord" aria-label="FLOURISH">
          {[...'FLOURISH'].map((c, i) => <span className="lw" key={i} aria-hidden="true">{c}</span>)}
        </h1>
        <p className="bn">ফ্লারিশ হজ ও ওমরাহ সার্ভিসেস</p>
        <div className="lsub">Hajj · Umrah · Tours</div>
      </div>
      <button className="skip" type="button"
        onClick={() => ref.current && ref.current._finish && ref.current._finish()}>Skip →</button>
      <div id="alt">ALTITUDE · <span id="altNum">0</span> FT</div>
    </div>
  );
}
