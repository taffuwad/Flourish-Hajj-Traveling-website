import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV, CONTACT, img, pathFor } from '../data/content.js';
import { getLenis } from '../hooks/useEnv.js';
import FlipLink from './FlipLink.jsx';

/* Mayer header: white over hero video, solid after scroll / on inner pages.
   Flip links in nav + Book pill; Motion nav indicator + menu kept. */
export default function Header({ page, go, lang, setLang, t }) {
  const [solid, setSolid] = useState(page !== 'home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setSolid(!(page === 'home' && window.scrollY < window.innerHeight * 0.82));
    update();
    window.addEventListener('scroll', update, { passive: true });
    const lenis = getLenis();
    if (lenis) lenis.on('scroll', update);
    return () => { window.removeEventListener('scroll', update); if (lenis) lenis.off('scroll', update); };
  }, [page]);

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
  }, [open]);

  const navClick = (e, id) => { e.preventDefault(); setOpen(false); go(id); };
  const langSwitch = (
    <div className="lang" role="group" aria-label="Language">
      <button type="button" className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
      <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
    </div>
  );

  return (
    <>
      <motion.header id="header" className={solid ? 'solid' : ''}
        initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 0.8, 0.24, 1], delay: 0.15 }}>
        <div className="wrap hbar">
          <a className="logo" href="/" onClick={(e) => navClick(e, 'home')} aria-label="Flourish — Home">
            <span className="badge"><img src={img('logo-icon.png')} alt="" width="35" height="39" /></span>
            <span><b>FLOURISH</b><small>{t.brandSub}</small></span>
          </a>
          <nav className="main" aria-label="Main">
            {NAV.map(([id]) => (
              <span key={id} style={{ position: 'relative', display: 'inline-flex' }}>
                <FlipLink text={t.nav[id]} href={pathFor(id)}
                  className={page === id ? 'active' : ''}
                  ariaCurrent={page === id ? 'page' : undefined}
                  onClick={(e) => navClick(e, id)} />
                {page === id && <motion.span className="ind" layoutId="nav-ind"
                  style={{ position: 'absolute', left: 0, right: 0, bottom: -2, height: 2, background: 'var(--gold)', borderRadius: 2 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              </span>
            ))}
          </nav>
          <div className="hright">
            <a className="call" href="tel:+8801329726873">
              <small>{t.hotline}</small>{CONTACT.hotline}
            </a>
            {langSwitch}
            <FlipLink text={t.bookNow} href="/contact" className="pill book"
              onClick={(e) => navClick(e, 'contact')} />
            <button className="burger" type="button" aria-label={t.menu} aria-expanded={open}
              onClick={() => setOpen(true)}><i /><i /><i /></button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="menu" role="dialog" aria-modal="true" aria-label={t.menu}
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.25, 1] }}>
            <button className="close" type="button" aria-label={t.close}
              onClick={() => setOpen(false)}>×</button>
            <nav aria-label="Mobile">
              {NAV.map(([id], i) => (
                <motion.a key={id} href={pathFor(id)} className={page === id ? 'active' : ''}
                  initial={{ y: 26, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.45 }}
                  onClick={(e) => navClick(e, id)}>{t.nav[id]}</motion.a>
              ))}
            </nav>
            {langSwitch}
            <small>{CONTACT.address[lang]}<br />{t.hotline} {CONTACT.hotline}</small>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
