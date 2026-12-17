import { NAV, CONTACT, SERVICES, img, pathFor, waLink } from '../data/content.js';

/* Mayer footer + sticky mobile bar (Call / WhatsApp / Book). */
export default function Footer({ go, lang, t }) {
  const navClick = (e, id) => { e.preventDefault(); go(id); };
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="fgrid2">
            <div>
              <div className="flogo">
                <img loading="lazy" decoding="async" src={img('logo-full.png')}
                  alt="Flourish Hajj & Umrah Services" width="162" height="144" />
              </div>
              <p className="fdesc">{t.footerDesc}</p>
              <span className="script">Trust · Service · Care</span>
            </div>
            <div>
              <h4>{t.quickLinks}</h4>
              <ul>
                {NAV.map(([id]) => (
                  <li key={id}><a href={pathFor(id)} onClick={(e) => navClick(e, id)}>{t.nav[id]}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{t.services}</h4>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a href={pathFor(s.page)} onClick={(e) => navClick(e, s.page)}>{s[lang][0]}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{t.contact}</h4>
              <ul>
                <li>{CONTACT.address[lang]}</li>
                <li><a href="tel:+8801329726873">{t.hotline}: {CONTACT.hotline}</a></li>
                <li><a href="tel:+8801329726872">{t.office}: {CONTACT.office}</a></li>
                <li><a href="tel:+8801329726862">{t.ceo}: {CONTACT.ceo}</a></li>
                <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li><a href={CONTACT.fbHajj} target="_blank" rel="noopener">Facebook — Hajj &amp; Umrah</a></li>
                <li><a href={CONTACT.fbTours} target="_blank" rel="noopener">Facebook — Tours &amp; Travels</a></li>
              </ul>
            </div>
          </div>
          <div className="copy">
            <span>© 2026 Flourish Hajj &amp; Umrah Services · Flourish Tours &amp; Travels — {t.rights}</span>
            <span>{t.concept}</span>
            <span>DAC → JED → MAK → MAD</span>
          </div>
        </div>
      </footer>
      <div className="stickybar">
        <a href="tel:+8801329726873">{t.callShort}</a>
        <a target="_blank" rel="noopener" href={waLink(t.wa.general)}>{t.waShort}</a>
        <a className="book" href="/contact" onClick={(e) => navClick(e, 'contact')}>{t.bookShort}</a>
      </div>
    </>
  );
}
