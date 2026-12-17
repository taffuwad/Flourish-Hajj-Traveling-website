import { useLayoutEffect, useRef } from 'react';
import { gsap, RM } from '../hooks/useEnv.js';
import { PlaneGlyph } from './FlipLink.jsx';

/* Mayer route map, sacred route: arcs scrub-draw DAC -> JED -> MAK -> MAD,
   rippling pins, plane rides the main arc via getPointAtLength. */
const PTS = [[140, 350], [500, 150], [790, 220], [1060, 110]];
const CODES = ['DAC', 'JED', 'MAK', 'MAD'];

export default function RouteMap({ cities }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (RM) return undefined;
    const ctx = gsap.context(() => {
      const paths = [...ref.current.querySelectorAll('.arc-path')];
      paths.forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        gsap.to(path, { strokeDashoffset: 0, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'center center', scrub: 0.8,
            onUpdate: (self) => {
              if (self.progress > 0.98) { path.style.strokeDasharray = '6 8'; path.style.strokeDashoffset = '0'; }
            } } });
      });
      ref.current.querySelectorAll('.ripple').forEach((r, i) => {
        gsap.fromTo(r, { attr: { r: 6 }, opacity: 0.9 },
          { attr: { r: 26 }, opacity: 0, duration: 2, repeat: -1, delay: i * 0.3, ease: 'power1.out' });
      });
      const plane = ref.current.querySelector('#routePlane');
      const main = ref.current.querySelector('#routeMain');
      const prog = { t: 0 };
      gsap.to(prog, { t: 1, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: 0.8 },
        onUpdate: () => {
          const total = main.getTotalLength();
          const pt = main.getPointAtLength(prog.t * total);
          const pt2 = main.getPointAtLength(Math.min(total, prog.t * total + 2));
          const ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;
          plane.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang})`);
        } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const arcs = PTS.slice(1).map(([x, y], i) => {
    const [x0, y0] = PTS[i];
    const mx = (x0 + x) / 2;
    const my = Math.min(y0, y) - 90;
    return `M${x0} ${y0} Q${mx} ${my} ${x} ${y}`;
  });

  return (
    <svg id="routeSvg" ref={ref} viewBox="0 0 1200 460" role="img"
      aria-label={cities.join(' — ')} preserveAspectRatio="xMidYMid meet">
      <g fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1.5">
        <path d="M60 380 Q300 320 520 360 T1140 320" />
        <path d="M120 430 Q480 390 820 425 T1160 405" />
        <path d="M200 130 Q560 85 900 130 T1150 115" />
      </g>
      <path id="routeMain" d="M140 350 C 320 160, 420 120, 500 150 S 700 260, 790 220 S 980 90, 1060 110"
        fill="none" stroke="none" />
      <g id="arcs">
        {arcs.map((d, i) => (
          <path key={CODES[i]} className="arc-path" d={d}
            fill="none" stroke="#D6A443" strokeWidth="2.5" strokeDasharray="6 8" />
        ))}
      </g>
      <g id="pins">
        {PTS.map(([x, y], i) => (
          <g key={CODES[i]}>
            <circle cx={x} cy={y} r={i === 0 ? 9 : 6} fill={i === 0 ? '#fff' : '#D6A443'} />
            {i === 0 && <circle cx={x} cy={y} r="4" fill="#D6A443" />}
            <circle className="ripple" cx={x} cy={y} r="6" fill="none" stroke="#D6A443" strokeWidth="1.5" />
            <text className="rlabel" x={x + 16} y={y + 6}>{CODES[i]} · {cities[i]}</text>
          </g>
        ))}
      </g>
      <g id="routePlane"><PlaneGlyph fill="#F0D49A" scale={1.7} /></g>
    </svg>
  );
}
