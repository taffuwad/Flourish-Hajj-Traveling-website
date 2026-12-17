import { useMemo, useState } from 'react';
import { PACKAGES, CONSULTANTS, CONTACT, VISA, img, waLink } from '../data/content.js';
import { usePageAnims } from '../hooks/usePageAnims.js';
import {
  SectionHead, PackageCard, InfoCard, DestRows, Steps, SubHero, FinalCta, ShariahSection,
} from '../components/Cards.jsx';
import FlipLink from '../components/FlipLink.jsx';
import RouteMap from '../components/RouteMap.jsx';

const FareArc = () => (
  <svg className="arc" viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">
    <path d="M4 28 C 100 2, 200 2, 296 24" />
  </svg>
);

export function Hajj({ lang, t }) {
  usePageAnims([lang]);
  const legs = [
    ['DAC', 'JED', t.route[0], t.route[1]],
    ['JED', 'MAK', t.route[1], t.route[2]],
    ['MAK', 'MAD', t.route[2], t.route[3]],
  ];
  return (
    <>
      <SubHero image="hero.jpg" alt="Kaaba at night, Masjid al-Haram, Makkah"
        eyebrow={t.nav.hajj} title={t.hajjHero[0]} text={t.hajjHero[1]} />
      <section className="sec"><div className="wrap">
        <SectionHead eyebrow={t.packagesEyebrow} title={t.packagesTitle} />
        <div className="grid2">
          {PACKAGES.map((p) => <PackageCard key={p.id} pkg={p} lang={lang} t={t} />)}
        </div>
        <div style={{ marginTop: 'clamp(2.6rem,5vw,4rem)' }}>
          {legs.map(([a, b, ca, cb]) => (
            <div className="fare" data-reveal key={`${a}-${b}`}>
              <div>
                <div className="code">{a} <em>→</em> {b}</div>
                <div style={{ color: 'var(--slate)' }}>{ca} — {cb}</div>
              </div>
              <FareArc />
              <div className="amt">
                <b>{t.contactDetails}</b>
                <span>{t.enquireWa}</span>
              </div>
              <FlipLink text={t.enquireWa} className="pill navy" target="_blank" rel="noopener"
                href={waLink(t.wa.umrah)} />
            </div>
          ))}
        </div>
      </div></section>
      <section className="sec routes" id="routesSec">
        <div className="big" data-para-x="-60" aria-hidden="true">ROUTES</div>
        <div className="wrap">
          <div className="eyebrow light" data-reveal>{t.journeyEyebrow}</div>
          <h2 className="split" style={{ fontSize: 'clamp(38px,5.4vw,72px)', marginTop: 14 }}>
            {t.journeyTitle}
          </h2>
          <RouteMap cities={t.route} />
          <Steps steps={t.steps} />
        </div>
      </section>
      <ShariahSection image="minaret.jpg" alt="Minaret of the Prophet's Mosque, Madinah" t={t} />
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <SectionHead eyebrow={t.faqTitle} title={t.faqTitle} />
        <div className="faq" data-reveal>
          {t.faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
        <div data-reveal style={{ marginTop: 30, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <FlipLink text={t.enquireWa} className="pill" target="_blank" rel="noopener"
            href={waLink(t.wa.umrah)} />
          <FlipLink text={`${t.callTeam} · ${CONTACT.hotline}`} className="pill ghost"
            href="tel:+8801329726873" />
        </div>
      </div></section>
    </>
  );
}

export function Flights({ lang, t }) {
  usePageAnims([lang]);
  const [form, setForm] = useState({ dest: '', date: '', ret: '', pax: '1' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const lines = [t.wa.flights,
      form.dest && `${t.destination}: ${form.dest}`,
      form.date && `${t.travelDate}: ${form.date}`,
      form.ret && `${t.returnDate}: ${form.ret}`,
      form.pax && `${t.passengers}: ${form.pax}`].filter(Boolean);
    window.open(waLink(lines.join('\n')), '_blank');
  };
  const imgs = ['wing.jpg', 'cox.jpg', 'office.jpg'];
  return (
    <>
      <SubHero image="wing.jpg" alt="Airplane wing above clouds at sunset"
        eyebrow={t.nav.flights} title={t.flightsHero[0]} text={t.flightsHero[1]} />
      <section className="sec"><div className="wrap">
        <div className="grid3">
          {t.flightCards.map(([title, text], i) => (
            <InfoCard key={title} image={imgs[i]} tag={t.nav.flights} title={title}
              text={text} t={t} href={waLink(t.wa.flights)} />
          ))}
        </div>
        <div style={{ marginTop: 'clamp(3rem,6vw,5rem)' }}>
          <SectionHead eyebrow={t.nav.flights} title={t.flightFormTitle} />
          <form className="form" data-reveal onSubmit={submit}>
            <div>
              <label htmlFor="flDest">{t.destination}</label>
              <input id="flDest" required placeholder="Dhaka → Jeddah"
                value={form.dest} onChange={set('dest')} />
            </div>
            <div>
              <label htmlFor="flPax">{t.passengers}</label>
              <input id="flPax" type="number" min="1" max="99"
                value={form.pax} onChange={set('pax')} />
            </div>
            <div>
              <label htmlFor="flDate">{t.travelDate}</label>
              <input id="flDate" type="date" value={form.date} onChange={set('date')} />
            </div>
            <div>
              <label htmlFor="flRet">{t.returnDate}</label>
              <input id="flRet" type="date" value={form.ret} onChange={set('ret')} />
            </div>
            <div className="full">
              <FlipLink type="submit" className="pill navy" text={t.getQuote} />
            </div>
          </form>
        </div>
      </div></section>
      <FinalCta t={t} />
    </>
  );
}

export function Visa({ lang, t }) {
  usePageAnims([lang]);
  const [q, setQ] = useState('');
  const list = useMemo(
    () => VISA.filter((c) => c.toLowerCase().includes(q.trim().toLowerCase())), [q]);
  const rows = list.map((c) => ({
    name: c,
    href: waLink(t.wa.visa(c)),
    note: c === 'Schengen' ? 'Visa area' : undefined,
  }));
  return (
    <>
      <SubHero image="bangkok.jpg" alt="Bangkok skyline, Thailand"
        eyebrow={t.nav.visa} title={t.visaHero[0]} text={t.visaHero[1]} />
      <section className="sec"><div className="wrap">
        <SectionHead eyebrow={t.visaEyebrow} title={t.visaTitle} lead={t.visaLead} />
        <div className="form searchbar" data-reveal>
          <div className="full">
            <label htmlFor="visaSearch">{t.searchDest}</label>
            <input id="visaSearch" type="search" placeholder={t.searchDest}
              value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <DestRows rows={rows} t={t} />
        <div style={{ marginTop: 'clamp(2.6rem,5vw,4rem)' }}>
          <Steps steps={t.steps} />
        </div>
      </div></section>
      <FinalCta t={t} />
    </>
  );
}

export function Tours({ lang, t }) {
  usePageAnims([lang]);
  const rows = [
    { name: t.toursList[1], img: 'bangkok.jpg', href: waLink(t.wa.general) },
    { name: t.toursList[2], img: 'dubai.jpg', href: waLink(t.wa.general) },
    { name: t.toursList[0], img: 'cox.jpg', href: waLink(t.wa.general) },
    { name: t.studyList[0], img: 'office.jpg', href: waLink(t.wa.study) },
    { name: t.studyList[1], img: 'passport.jpg', href: waLink(t.wa.study) },
  ];
  return (
    <>
      <SubHero image="kl.jpg" alt="Kuala Lumpur skyline at dusk"
        eyebrow={t.nav.tours} title={t.toursHero[0]} text={t.toursHero[1]} />
      <section className="sec"><div className="wrap">
        <div className="grid2">
          <div className="desk" data-reveal>
            <div className="eyebrow">{t.toursDesk}</div>
            <h3 style={{ marginTop: 14 }}>{t.toursDesk}</h3>
            <p>{t.servicesLead}</p>
            <ul>{t.toursList.map((x) => <li key={x}>{x}</li>)}</ul>
            <FlipLink text={t.enquireWa} className="pill navy" target="_blank" rel="noopener"
              href={waLink(t.wa.general)} />
          </div>
          <div className="desk dark" data-reveal>
            <div className="eyebrow light">{t.studyDesk}</div>
            <h3 style={{ marginTop: 14 }}>{t.studyDesk}</h3>
            <p>{t.servicesLead}</p>
            <ul>{t.studyList.map((x) => <li key={x}>{x}</li>)}</ul>
            <FlipLink text={t.enquireWa} className="pill" target="_blank" rel="noopener"
              href={waLink(t.wa.study)} />
          </div>
        </div>
        <div style={{ marginTop: 'clamp(3rem,6vw,5rem)' }}>
          <SectionHead eyebrow={t.nav.tours} title={t.servicesTitle} />
          <DestRows rows={rows} t={t} />
        </div>
      </div></section>
      <FinalCta t={t} />
    </>
  );
}

export function About({ lang, t }) {
  usePageAnims([lang]);
  return (
    <>
      <SubHero image="minaret.jpg" alt="Minaret of the Prophet's Mosque, Madinah"
        eyebrow={t.nav.about} title={t.aboutHero[0]} text={t.aboutHero[1]} />
      <section className="sec"><div className="wrap split2">
        <div>
          <div className="eyebrow" data-reveal>{t.whyEyebrow}</div>
          <h2 className="split" style={{ fontSize: 'clamp(38px,5vw,68px)', margin: '14px 0 16px' }}>
            {t.aboutTitle}
          </h2>
          <p className="lead" data-reveal style={{ maxWidth: '58ch' }}>{t.aboutText}</p>
          <div className="why" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 34 }}>
            {t.why.map(([title, text]) => (
              <div className="item" data-reveal key={title}><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
        <div className="arch" data-clip>
          <img data-parallax loading="lazy" decoding="async" src={img('kaaba-close.jpg')}
            alt="Kaaba gold detail at night, Makkah" width="800" height="1066" />
        </div>
      </div></section>
      <section className="sec ivory"><div className="wrap">
        <div className="grid2">
          <div className="desk dark" data-reveal>
            <h3>{t.desk1[0]}</h3><p>{t.desk1[1]}</p>
            <div className="consultants" style={{ marginTop: 18 }}>
              {CONSULTANTS.map((name) => (
                <div className="consultant" key={name}>
                  <b>{name}</b>
                  <span>{t.consultantRole}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="desk" data-reveal>
            <h3>{t.desk2[0]}</h3><p>{t.desk2[1]}</p>
            <ul>{t.toursList.concat(t.studyList.slice(0, 2)).map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        <p className="lead" data-reveal style={{ marginTop: 30 }}>
          {CONTACT.address[lang]} · {t.hotline} {CONTACT.hotline}
        </p>
      </div></section>
      <FinalCta t={t} />
    </>
  );
}

export function Contact({ lang, t }) {
  usePageAnims([lang]);
  const [form, setForm] = useState({ name: '', phone: '', service: 0, msg: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const service = t.serviceOptions[Number(form.service)] || t.serviceOptions[0];
    const lines = [t.wa.general,
      `${t.formName}: ${form.name}`,
      `${t.formPhone}: ${form.phone}`,
      `${t.formService}: ${service}`,
      form.msg && `${t.formMsg}: ${form.msg}`].filter(Boolean);
    window.open(waLink(lines.join('\n')), '_blank');
  };
  return (
    <>
      <SubHero image="madinah.jpg" alt="Prophet's Mosque, Madinah"
        eyebrow={t.nav.contact} title={t.contactHero[0]} text={t.contactHero[1]} />
      <section className="sec"><div className="wrap split2">
        <form className="form" data-reveal onSubmit={submit}>
          <div>
            <label htmlFor="cName">{t.formName}</label>
            <input id="cName" required autoComplete="name" placeholder={t.namePh}
              value={form.name} onChange={set('name')} />
          </div>
          <div>
            <label htmlFor="cPhone">{t.formPhone}</label>
            <input id="cPhone" required autoComplete="tel" inputMode="tel" placeholder={t.phonePh}
              value={form.phone} onChange={set('phone')} />
          </div>
          <div className="full">
            <label htmlFor="cService">{t.formService}</label>
            <select id="cService" value={form.service} onChange={set('service')}>
              {t.serviceOptions.map((s, i) => <option key={s} value={i}>{s}</option>)}
            </select>
          </div>
          <div className="full">
            <label htmlFor="cMsg">{t.formMsg}</label>
            <textarea id="cMsg" rows="4" placeholder={t.msgPh}
              value={form.msg} onChange={set('msg')} />
          </div>
          <div className="full">
            <FlipLink type="submit" className="pill" text={t.sendWa} />
          </div>
        </form>
        <div className="info-card" data-reveal>
          <h3>Flourish</h3>
          <div className="row"><small>{t.office}</small>{CONTACT.address[lang]}</div>
          <div className="row"><small>{t.advertised247}</small>
            <a href="tel:+8801329726873">{CONTACT.hotline}</a></div>
          <div className="row"><small>{t.office}</small>
            <a href="tel:+8801329726872">{CONTACT.office}</a></div>
          <div className="row"><small>{t.ceo}</small>
            <a href="tel:+8801329726862">{CONTACT.ceo}</a></div>
          <div className="row"><small>{t.email}</small>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          <div className="row"><small>{t.follow}</small>
            <a href={CONTACT.fbHajj} target="_blank" rel="noopener">Facebook — Hajj &amp; Umrah</a><br />
            <a href={CONTACT.fbTours} target="_blank" rel="noopener">Facebook — Tours &amp; Travels</a>
          </div>
          <div className="row">
            <FlipLink text={t.maps} className="pill" href={CONTACT.maps}
              target="_blank" rel="noopener" />
          </div>
        </div>
      </div></section>
    </>
  );
}
