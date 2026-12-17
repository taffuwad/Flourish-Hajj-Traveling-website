
/* Per-letter roll-flip (Mayer), 0.1s stagger via CSS --i.
   Bangla text flips whole words — letter-splitting breaks conjuncts.
   No cube flip (mirrored text), no hover-media gate. */
const HAS_BN = /[\u0980-\u09FF]/;

export function FlipText({ text }) {
  const units = HAS_BN.test(text)
    ? text.split(/(\s+)/).filter((w) => w.length)
    : [...text];
  return (
    <span className="flip" aria-hidden="true">
      {units.map((u, i) => (
        <span className="fl" style={{ '--i': i }} key={i}>
          <span>{u === ' ' ? ' ' : u}</span>
          <span>{u === ' ' ? ' ' : u}</span>
        </span>
      ))}
    </span>
  );
}

export default function FlipLink({ text, className = '', href, onClick, target, rel, type, ariaCurrent }) {
  if (type === 'submit' || type === 'button') {
    return (
      <button type={type} className={className} onClick={onClick} aria-label={text}>
        <FlipText text={text} />
      </button>
    );
  }
  return (
    <a href={href} className={className} onClick={onClick} target={target} rel={rel}
      aria-label={text} aria-current={ariaCurrent}>
      <FlipText text={text} />
    </a>
  );
}

export const PlaneIcon = ({ style }) => (
  <svg viewBox="0 0 24 24" style={style} aria-hidden="true">
    <path d="M21.5 15.5v-2l-8.5-5V3.25a1.75 1.75 0 0 0-3.5 0v5.25l-8.5 5v2l8.5-2.5v5L7 20v1.5l4.5-1 4.5 1V20L13.5 18v-5l8 2.5z" />
  </svg>
);

export const PlaneGlyph = ({ fill = '#0A2540', scale = 2 }) => (
  <path d="M21.5 15.5v-2l-8.5-5V3.25a1.75 1.75 0 0 0-3.5 0v5.25l-8.5 5v2l8.5-2.5v5L7 20v1.5l4.5-1 4.5 1V20L13.5 18v-5l8 2.5z"
    fill={fill} transform={`scale(${scale}) translate(-12,-12) rotate(90)`} />
);
