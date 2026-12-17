import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, RM, splitEl, splitWords } from "../hooks/useEnv.js";
import {
  SERVICES,
  PACKAGES,
  CONTACT,
  VISA,
  img,
  video,
  waLink,
} from "../data/content.js";
import { usePageAnims } from "../hooks/usePageAnims.js";
import {
  SectionHead,
  ServiceCard,
  PackageCard,
  VisaChips,
  Steps,
  FinalCta,
  ShariahSection,
} from "../components/Cards.jsx";
import FlipLink, { PlaneGlyph } from "../components/FlipLink.jsx";
import RouteMap from "../components/RouteMap.jsx";

export default function Home({ go, lang, t }) {
  usePageAnims([lang]);
  const heroRef = useRef(null);
  const vidRef = useRef(null);
  const [form, setForm] = useState({ to: "JED · Jeddah", service: 1, pax: 0 });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const v = vidRef.current;
    if (v && RM) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
  }, []);

  useLayoutEffect(() => {
    if (RM) return undefined;
    const ctx = gsap.context(() => {
      const arc = heroRef.current.querySelector("#heroArc");
      const plane = heroRef.current.querySelector("#heroPlane");
      if (arc && plane) {
        const len = arc.getTotalLength();
        const o = { t: 0 };
        gsap.to(o, {
          t: 1,
          duration: 9,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            const pt = arc.getPointAtLength(o.t * len);
            const pt2 = arc.getPointAtLength(Math.min(len, o.t * len + 3));
            const ang =
              (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
            plane.setAttribute(
              "transform",
              `translate(${pt.x} ${pt.y}) rotate(${ang})`,
            );
            plane.style.opacity =
              o.t < 0.04 ? o.t / 0.04 : o.t > 0.96 ? (1 - o.t) / 0.04 : 1;
          },
        });
      }
      const title = heroRef.current.querySelector("#heroTitleText");
      if (title) {
        const units = lang === "bn" ? splitWords(title) : splitEl(title);
        gsap.fromTo(
          units,
          { yPercent: 115, rotate: lang === "bn" ? 0 : 5, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.05,
            stagger: lang === "bn" ? 0.06 : 0.035,
            ease: "power4.out",
            delay: 0.15,
          },
        );
      }
      gsap.to("#heroVid", {
        scale: 1.12,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      gsap.to(".scrollcue", {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 0.9,
        ease: "sine.inOut",
      });
    }, heroRef);
    return () => ctx.revert();
  }, [lang]);

  const submit = (e) => {
    e.preventDefault();
    const svc = t.heroServices[Number(form.service)] || t.heroServices[0];
    const pax = t.travellerOpts[Number(form.pax)] || t.travellerOpts[0];
    window.open(waLink(t.waHero(svc, form.to, pax)), "_blank");
  };

  const marquee = [...SERVICES.map((s) => s[lang][0]), ...t.route];

  return (
    <>
      {/* Mayer hero: full-screen video, eyebrow, huge headline + script word,
          sub line, frosted-glass search, scroll cue, arc + clouds. */}
      <div className="hero" id="hero" ref={heroRef}>
        
        <video
          className="vid"
          id="heroVid"
          ref={vidRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          src={video("heroVid.mp4")}
          onPlaying={(e) => e.currentTarget.classList.add("ready")}
        />
        <div className="shade" />
        <svg
          id="heroPath"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            id="heroArc"
            d="M-40 560 C 380 380, 900 300, 1500 180"
            fill="none"
            stroke="#D6A443"
            strokeWidth="3"
            strokeDasharray="8 10"
            strokeLinecap="round"
          />
          <g id="heroPlane">
            <PlaneGlyph fill="#fff" scale={2} />
          </g>
        </svg>
        <svg
          className="cloud"
          data-para="-30"
          style={{ top: "22%", right: "12%" }}
          width="130"
          viewBox="0 0 120 50"
          aria-hidden="true"
        >
          <path
            d="M18 40 q10-22 36-16 q22-16 40 2 q20 0 16 14 l-92 0 q-10-2 0 0"
            fill="rgba(255,255,255,.85)"
          />
        </svg>
        <svg
          className="cloud"
          data-para="40"
          style={{ top: "38%", right: "30%" }}
          width="84"
          viewBox="0 0 120 50"
          aria-hidden="true"
        >
          <path
            d="M18 40 q10-22 36-16 q22-16 40 2 q20 0 16 14 l-92 0 q-10-2 0 0"
            fill="rgba(255,255,255,.6)"
          />
        </svg>
        <div className="wrap inner">
          <p className="eyebrow" data-reveal>
            {t.heroEyebrow}
          </p>
          <h1>
            <span className="script">Flourish</span>
            <span id="heroTitleText">{t.heroTitle}</span>
          </h1>
          <p className="sub" data-reveal>
            {t.heroSub}
          </p>
          <form className="glass" data-reveal onSubmit={submit}>
            <div>
              <label htmlFor="hsFrom">{t.from}</label>
              <select id="hsFrom" name="from" defaultValue="DAC">
                <option value="DAC">DAC · Dhaka</option>
              </select>
            </div>
            <div>
              <label htmlFor="hsTo">{t.to}</label>
              <select id="hsTo" name="to" value={form.to} onChange={set("to")}>
                <option>JED · Jeddah</option>
                <option>MED · Madinah</option>
                <option>MAK · Makkah</option>
              </select>
            </div>
            <div>
              <label htmlFor="hsService">{t.service}</label>
              <select
                id="hsService"
                name="service"
                value={form.service}
                onChange={set("service")}
              >
                {t.heroServices.map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="hsPax">{t.travellers}</label>
              <select
                id="hsPax"
                name="pax"
                value={form.pax}
                onChange={set("pax")}
              >
                {t.travellerOpts.map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <FlipLink type="submit" className="pill" text={t.search} />
          </form>
          <div className="hinfo" data-reveal>
            <span>
              {t.hotline} <b>{CONTACT.hotline}</b>
            </span>
            <i aria-hidden="true">/</i>
            <span>{CONTACT.address[lang]}</span>
            <i aria-hidden="true">/</i>
            <span>
              Facebook <b>Flourish Hajj &amp; Umrah</b>
            </span>
          </div>
          <div className="scrollcue" aria-hidden="true" />
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...marquee, ...marquee].map((w, i) => (
            <span key={i}>
              {w} <b>◆</b>
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="sec">
        <div className="wrap">
          <SectionHead
            eyebrow={t.servicesEyebrow}
            title={t.servicesTitle}
            lead={t.servicesLead}
          />
          <div className="bento">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} service={s} go={go} lang={lang} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Navy routes + packages + real stats + steps */}
      <section className="sec routes" id="routesSec">
        <div className="big" data-para-x="-60" aria-hidden="true">
          ROUTES
        </div>
        <div className="wrap">
          <p className="eyebrow light" data-reveal>
            {t.routesEyebrow}
          </p>
          <h2
            className="split"
            style={{ fontSize: "clamp(38px,5.4vw,72px)", marginTop: 14 }}
          >
            {t.routesTitle}
          </h2>
          <RouteMap cities={t.route} />
          <div className="stats">
            <div className="stat">
              <b>
                <span data-count="5.9" data-dec="1">
                  0
                </span>
                <em>K</em>
              </b>
              <span>{t.stats[0]}</span>
            </div>
            <div className="stat">
              <b>
                <span data-count="17">0</span>
              </b>
              <span>{t.stats[1]}</span>
            </div>
            <div className="stat">
              <b>
                <span data-count="2">0</span>
              </b>
              <span>{t.stats[2]}</span>
            </div>
            <div className="stat">
              <b>
                <span data-count="24">0</span>
                <em>/7</em>
              </b>
              <span>{t.stats[3]}</span>
            </div>
          </div>
          <div style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
            <SectionHead
              light
              eyebrow={t.packagesEyebrow}
              title={t.packagesTitle}
            />
            <div className="grid2">
              {PACKAGES.map((p) => (
                <PackageCard key={p.id} pkg={p} lang={lang} t={t} />
              ))}
            </div>
          </div>
          <div style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
            <div className="eyebrow light" data-reveal>
              {t.journeyEyebrow}
            </div>
            <h2
              className="split"
              style={{ fontSize: "clamp(34px,4.6vw,60px)", marginTop: 14 }}
            >
              {t.journeyTitle}
            </h2>
            <Steps steps={t.steps} />
          </div>
        </div>
      </section>

      <ShariahSection
        image="kaaba-close.jpg"
        alt="Kaaba gold detail at night, Makkah"
        t={t}
      />

      {/* Visa strip + why */}
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="visa-strip" data-clip>
            <div>
              <p className="eyebrow">{t.visaEyebrow}</p>
              <h2 className="split">{t.visaTitle}</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                {t.visaLead}
              </p>
              <VisaChips t={t} list={VISA.slice(0, 9)} />
              <div style={{ marginTop: 26 }}>
                <FlipLink
                  text={t.explore}
                  href="/visa"
                  className="pill navy"
                  onClick={(e) => {
                    e.preventDefault();
                    go("visa");
                  }}
                />
              </div>
            </div>
            <div className="arch" data-clip>
              <img
                loading="lazy"
                decoding="async"
                src={img("passport.jpg")}
                alt="Traveller preparing documents for a journey"
                width="800"
                height="900"
              />
            </div>
          </div>
          <div style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
            <SectionHead eyebrow={t.whyEyebrow} title={t.whyTitle} />
            <div className="why">
              {t.why.map(([title, text]) => (
                <div className="item" data-reveal key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta t={t} />
    </>
  );
}
