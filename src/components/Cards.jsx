import { useState } from 'react';
import { motion } from 'motion/react';
import { VISA, CONSULTANTS, DEST_IMG, img, pathFor, waLink } from '../data/content.js';
import FlipLink from './FlipLink.jsx';
import CursorReveal from './CursorReveal.jsx';

const RouteLine = () => (
  <svg className="route-line" viewBox="0 0 300 6" preserveAspectRatio="none" aria-hidden="true">
    <path className="rl" d="M0 3 H300" />
  </svg>
);

export function SectionHead({ eyebrow, title, lead, light }) {
  return (
    <div className="sec-head">
      <div>
        <div className={`eyebrow${light ? ' light' : ''}`} data-reveal>{eyebrow}</div>
        <h2 className="split">{title}</h2>
      </div>
      {lead && <p className="lead" data-reveal>{lead}</p>}
    </div>
  );
}

/* Mayer card: white 26px, lift + image zoom + quick-CTA reveal, route line.
   lang defaults safe; call sites pass lang everywhere. */
export function ServiceCard({ service, go, lang = 'bn', t }) {
  const [title, text] = service[lang] || service.bn;
  const wide = service.span === 'wide';
  return (
    <motion.article className={`card${wide ? ' wide arch' : ''}`} data-clip
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, ease: 'easeOut' }}>
      <div className="ph">
        <span className="tag">{t.nav[service.page]}</span>
        <img loading="lazy" decoding="async" src={img(service.img)}
          alt={title} width="900" height="700" />
        <a className="quick" href={pathFor(service.page)}
          onClick={(e) => { e.preventDefault(); go(service.page); }}>{t.explore}</a>
      </div>
      <div className="bd">
        <h3>{title}</h3>
        <p className="meta">{text}</p>
        <div className="ft">
          <span className="price" style={{ marginTop: 0 }}>{t.contactDetails}</span>
          <a className="go" href={pathFor(service.page)}
            onClick={(e) => { e.preventDefault(); go(service.page); }}>
            {t.explore} <i aria-hidden="true">→</i>
          </a>
        </div>
        <RouteLine />
      </div>
    </motion.article>
  );
}

export function PackageCard({ pkg, lang = 'bn', t }) {
  const [title, text] = pkg[lang] || pkg.bn;
  const msg = pkg.id === 'hajj2028' ? t.wa.hajj : t.wa.umrah;
  return (
    <motion.article className="card arch" data-clip
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, ease: 'easeOut' }}>
      <div className="ph">
        <span className="tag">{pkg.id === 'hajj2028' ? 'Hajj 2028' : 'Umrah'}</span>
        <img loading="lazy" decoding="async" src={img(pkg.img)}
          alt={title} width="800" height="900" />
        <a className="quick" target="_blank" rel="noopener" href={waLink(msg)}>{t.enquireWa}</a>
      </div>
      <div className="bd">
        <h3>{title}</h3>
        <p className="meta">{text}</p>
        <div className="ft">
          <span className="price" style={{ marginTop: 0 }}>{pkg.price || t.contactDetails}</span>
          <a className="go" target="_blank" rel="noopener" href={waLink(msg)}>
            {t.enquireWa} <i aria-hidden="true">→</i>
          </a>
        </div>
        <RouteLine />
      </div>
    </motion.article>
  );
}

/* Generic Mayer info card (flights / tours). */
export function InfoCard({ image, tag, title, text, t, href }) {
  return (
    <motion.article className="card" data-clip
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.55, ease: 'easeOut' }}>
      <div className="ph">
        {tag && <span className="tag">{tag}</span>}
        <img loading="lazy" decoding="async" src={img(image)} alt={title} width="900" height="700" />
        <a className="quick" target="_blank" rel="noopener" href={href}>{t.enquireWa}</a>
      </div>
      <div className="bd">
        <h3>{title}</h3>
        {text && <p className="meta">{text}</p>}
        <div className="ft">
          <span className="price" style={{ marginTop: 0 }}>{t.contactDetails}</span>
          <a className="go" target="_blank" rel="noopener" href={href}>
            {t.explore} <i aria-hidden="true">→</i>
          </a>
        </div>
        <RouteLine />
      </div>
    </motion.article>
  );
}

export function VisaChips({ t, list = VISA }) {
  if (!list.length) return <p className="lead">{t.noDest}</p>;
  return (
    <div className="chips" data-reveal>
      {list.map((c) => (
        <a key={c} className={`chip${c === 'Saudi Arabia' ? ' hot' : ''}`}
          target="_blank" rel="noopener" href={waLink(t.wa.visa(c))}>
          {c}{c === 'Schengen' && <small>Visa area</small>}
        </a>
      ))}
    </div>
  );
}

/* Mayer destination rows with cursor-follow arch image reveal. */
export function DestRows({ rows, t }) {
  const [active, setActive] = useState(null);
  if (!rows.length) return <p className="lead">{t.noDest}</p>;
  return (
    <div onMouseLeave={() => setActive(null)}>
      <CursorReveal active={active} />
      {rows.map((r, i) => (
        <a key={r.name} className="dest-row" target="_blank" rel="noopener"
          href={r.href} data-reveal
          onMouseEnter={() => setActive(r.img || DEST_IMG[r.name] || 'wing.jpg')}>
          <span className="idx">{String(i + 1).padStart(2, '0')}</span>
          <h3>{r.name}</h3>
          <span className="from">
            <b>{t.detailsShort || t.contactDetails}</b>
            {r.note || t.enquireWa}
          </span>
        </a>
      ))}
    </div>
  );
}

export function Steps({ steps }) {
  return (
    <div className="steps">
      {steps.map(([title, text], i) => (
        <div className="step" data-reveal key={title}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{title}</h3><p>{text}</p>
        </div>
      ))}
    </div>
  );
}

/* Mayer phero: tint gradient, eyebrow, huge title, lead, arch image. */
export function SubHero({ image, alt, eyebrow, title, text }) {
  return (
    <div className="phero subhero">
      <div className="wrap grid">
        <div>
          <div className="eyebrow" data-reveal>{eyebrow}</div>
          <h1 className="split">{title}</h1>
          <p className="lead" data-reveal>{text}</p>
        </div>
        <div className="arch" data-clip>
          <img data-parallax src={img(image)} alt={alt} width="800" height="900" />
        </div>
      </div>
    </div>
  );
}

/* Mayer CTA: navy, outlined giant word, script accent, flip pills. */
export function FinalCta({ t }) {
  return (
    <section className="sec cta">
      <div className="wrap">
        <div className="giant" data-para-x="50" aria-hidden="true">FLOURISH</div>
        <span className="script">Trust · Service · Care</span>
        <h2 className="split">{t.finalTitle}</h2>
        <p data-reveal>{t.finalSub}</p>
        <div className="btnrow" data-reveal>
          <FlipLink text={t.whatsappUs} className="pill" target="_blank" rel="noopener"
            href={waLink(t.wa.general)} />
          <FlipLink text={t.callTeam} className="pill ghost" href="tel:+8801329726873" />
        </div>
      </div>
    </section>
  );
}

export function ShariahSection({ image, alt, t }) {
  return (
    <div className="sec ivory"><div className="wrap shariah">
      <div>
        <div className="eyebrow" data-reveal>{t.shariahEyebrow}</div>
        <h2 className="split" style={{ fontSize: 'clamp(38px,5vw,68px)', margin: '14px 0 16px' }}>
          {t.shariahTitle}
        </h2>
        <p className="lead" data-reveal style={{ marginBottom: 28 }}>{t.shariahText}</p>
        <div className="consultants" data-reveal>
          {CONSULTANTS.map((name) => (
            <div className="consultant" key={name}>
              <b>{name}</b><span>{t.consultantRole}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="arch" data-clip>
        <img data-parallax loading="lazy" decoding="async" src={img(image)}
          alt={alt} width="800" height="1066" />
      </div>
    </div></div>
  );
}
