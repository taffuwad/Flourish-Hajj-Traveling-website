import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { getLenis, initLenis, RM } from './hooks/useEnv.js';
import { PATH_TO_PAGE, pathFor, waLink } from './data/content.js';
import { STR } from './data/i18n.js';
import Loader from './components/Loader.jsx';
import BoardingWipe from './components/BoardingWipe.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import { About, Contact, Flights, Hajj, Tours, Visa } from './pages/Pages.jsx';

const pageFromPath = () => PATH_TO_PAGE[window.location.pathname] || 'home';
const PAGES = { home: Home, hajj: Hajj, flights: Flights, visa: Visa, tours: Tours, about: About, contact: Contact };

export default function App() {
  const [page, setPage] = useState(pageFromPath);
  const [loaded, setLoaded] = useState(false);
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('flourish-lang') || 'bn'; } catch { return 'bn'; }
  });
  const pageRef = useRef(page);
  pageRef.current = page;
  const wipeRef = useRef(null);
  const t = STR[lang] || STR.bn;

  const setLang = useCallback((next) => {
    setLangState(next);
    try { localStorage.setItem('flourish-lang', next); } catch { /* private mode */ }
  }, []);

  useEffect(() => { initLenis(); }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.title = t.titles[page];
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t.descs[page]);
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', t.titles[page]);
    const ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', t.descs[page]);
  }, [lang, page, t]);

  const swap = useCallback((name) => {
    setPage(name);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, []);

  /* Mayer Boarding Pass Tear runs the page change (interruptible). */
  const go = useCallback((name, { push = true, instant = false } = {}) => {
    if (!PAGES[name]) name = 'home';
    if (name === pageRef.current) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (push) window.history.pushState({ page: name }, '', pathFor(name));
    if (instant || !wipeRef.current) swap(name);
    else wipeRef.current.run(name, swap);
  }, [swap]);

  useEffect(() => {
    const onPop = () => {
      const name = pageFromPath();
      if (name !== pageRef.current && wipeRef.current) wipeRef.current.run(name, swap);
      else swap(name);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [swap]);

  useEffect(() => {
    window.__FL = { get current() { return pageRef.current; }, navigate: (n) => go(n), waLink, setLang };
  }, [go, setLang]);

  const Page = PAGES[page];
  return (
    <MotionConfig reducedMotion={RM ? 'always' : 'user'}>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <BoardingWipe ref={wipeRef} />
      <Header page={page} go={go} lang={lang} setLang={setLang} t={t} />
      <main id="app" key={`${page}-${lang}`}>
        <Page go={go} lang={lang} t={t} />
      </main>
      <Footer go={go} lang={lang} t={t} />
    </MotionConfig>
  );
}
