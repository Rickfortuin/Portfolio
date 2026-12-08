import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TOURS } from "./tours";
import { useLang, inLang } from "../../i18n";
import cvNl from "../../Assets/CV Rick Fortuin-2026.pdf";
import cvEn from "../../Assets/CV Rick Fortuin-2026 EN.pdf";

const TourContext = createContext(null);
export const useTour = () => useContext(TourContext);

const PAD = 10;
const STORE = "rf-tour-progress";
const DWELL = 8000; // ms per stap bij automatisch afspelen
// teksten van de rondleiding zelf, per taal
const UI = {
  nl: {
    stop: "Stoppen", play: "▶ Afspelen", pause: "❚❚ Pauze", prev: "Vorige", next: "Volgende", done: "Afronden", stepOf: "Stap",
    endEyebrow: "Einde rondleiding", thanks: "Bedankt voor het kijken", seeking: "Van februari tot en met juli 2027 zoek ik een afstudeerstage.",
    wouldLike: (c) => ` Ik zou die graag bij ${c} doen.`, meet: " Laten we kennismaken.", cv: "Download mijn cv",
    other: "Andere rondleiding kiezen", again: "Opnieuw bekijken", close: "Sluiten", language: "Taal",
    chooserEyebrow: "Rondleiding", chooserTitle: "Waar wil je meer over weten?", resume: (n, a, b) => `Verder met ${n.toLowerCase()} · stap ${a} van ${b} →`,
    meta: (n) => `${n} stappen · ±1 minuut`,
  },
  en: {
    stop: "Stop", play: "▶ Play", pause: "❚❚ Pause", prev: "Back", next: "Next", done: "Finish", stepOf: "Step",
    endEyebrow: "End of the tour", thanks: "Thank you for watching", seeking: "From February to July 2027 I am looking for a graduation internship.",
    wouldLike: (c) => ` I would love to do it at ${c}.`, meet: " Let's get acquainted.", cv: "Download my CV",
    other: "Choose another tour", again: "Watch again", close: "Close", language: "Language",
    chooserEyebrow: "Tour", chooserTitle: "What would you like to know more about?", resume: (n, a, b) => `Continue the ${n.toLowerCase()} · step ${a} of ${b} →`,
    meta: (n) => `${n} steps · ±1 minute`,
  },
};
const hasLang = (tour, lang) => !!(tour && (tour[lang] || tour.steps.some((st) => st[lang])));

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "null");
  } catch (e) {
    return null;
  }
};
const save = (v) => {
  try {
    v ? localStorage.setItem(STORE, JSON.stringify(v)) : localStorage.removeItem(STORE);
  } catch (e) {}
};

function findTarget(selector, timeout = 2500) {
  return new Promise((resolve) => {
    const t0 = performance.now();
    const look = () => {
      const el = document.querySelector(selector);
      if (el) return resolve(el);
      if (performance.now() - t0 > timeout) return resolve(null);
      requestAnimationFrame(look);
    };
    look();
  });
}

// woorden in een element laten oplichten, en weer opruimen
function highlight(el, phrases) {
  const marks = [];
  if (!el || !phrases) return () => {};
  phrases.forEach((phrase) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest("mark.tour-hl")) continue;
      const i = node.data.indexOf(phrase);
      if (i < 0) continue;
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + phrase.length);
      const m = document.createElement("mark");
      m.className = "tour-hl";
      range.surroundContents(m);
      marks.push(m);
      break;
    }
  });
  requestAnimationFrame(() => marks.forEach((m) => m.classList.add("is-on")));
  return () =>
    marks.forEach((m) => {
      const p = m.parentNode;
      if (!p) return;
      while (m.firstChild) p.insertBefore(m.firstChild, m);
      p.removeChild(m);
      p.normalize();
    });
}

function CountUp({ value, prefix = "", suffix = "" }) {
  const [n, setN] = useState(reduceMotion() ? value : 0);
  useEffect(() => {
    if (reduceMotion()) return setN(value);
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / 1100);
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <b>
      {prefix}
      {n}
      {suffix}
    </b>
  );
}

export function TourProvider({ children }) {
  const [chooser, setChooser] = useState(false);
  const [tourKey, setTourKey] = useState(null);
  const [step, setStepState] = useState(0);
  const [ended, setEnded] = useState(null);
  const location = useLocation();
  const { lang, setLang } = useLang();

  const setStep = useCallback((s) => setStepState(s), []);
  const openChooser = useCallback(() => setChooser(true), []);
  const start = useCallback((key, at = 0) => {
    setChooser(false);
    setEnded(null);
    setStepState(at);
    setTourKey(key);
  }, []);
  const stop = useCallback(() => setTourKey(null), []);
  const finish = useCallback(() => {
    save(null);
    setEnded(tourKey);
    setTourKey(null);
  }, [tourKey]);

  // voortgang onthouden
  useEffect(() => {
    if (tourKey) save({ key: tourKey, step });
  }, [tourKey, step]);

  // rondleiding openen via de link, bijvoorbeeld ?tour=haskoning
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const key = q.get("tour");
    if (key && TOURS[key]) {
      // een bedrijfslink zonder taal opent in de taal van de rondleiding
      if (!q.get("lang") && !hasLang(TOURS[key], "en")) setLang("nl");
      const t = setTimeout(() => start(key), 900);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <TourContext.Provider value={{ openChooser }}>
      {children}
      {chooser && <Chooser onPick={start} onClose={() => setChooser(false)} lang={lang} />}
      {tourKey && (
        <TourRunner
          key={tourKey}
          tour={TOURS[tourKey]}
          step={step}
          setStep={setStep}
          onStop={stop}
          onFinish={finish}
          lang={hasLang(TOURS[tourKey], lang) ? lang : "nl"}
          siteLang={lang}
          setLang={hasLang(TOURS[tourKey], "en") ? setLang : null}
        />
      )}
      {ended && (
        <EndCard
          tour={inLang(TOURS[ended], lang)}
          lang={hasLang(TOURS[ended], lang) ? lang : "nl"}
          onClose={() => setEnded(null)}
          onOther={() => {
            setEnded(null);
            setChooser(true);
          }}
          onRestart={() => start(ended)}
        />
      )}
    </TourContext.Provider>
  );
}

function useEscape(fn) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && fn();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fn]);
}

function Chooser({ onPick, onClose, lang }) {
  const t = UI[lang];
  const first = useRef(null);
  const saved = load();
  const resume = saved && TOURS[saved.key] && saved.step > 0 ? saved : null;
  useEffect(() => {
    first.current && first.current.focus();
  }, []);
  useEscape(onClose);

  return (
    <div className="tour-backdrop" onClick={onClose}>
      <div className="chooser" role="dialog" aria-modal="true" aria-labelledby="chooser-title" onClick={(e) => e.stopPropagation()}>
        <p className="eyebrow">{t.chooserEyebrow}</p>
        <h2 id="chooser-title" className="section-title">{t.chooserTitle}</h2>
        {resume && (
          <button type="button" className="chooser-resume" onClick={() => onPick(resume.key, resume.step)}>
            {t.resume(inLang(TOURS[resume.key], lang).name, resume.step + 1, TOURS[resume.key].steps.length)}
          </button>
        )}
        <div className="chooser-grid">
          {Object.entries(TOURS)
            .filter(([, t]) => !t.hidden)
            .map(([key, raw], i) => {
              const tr = inLang(raw, lang);
              return (
                <button key={key} ref={i === 0 ? first : null} type="button" className={"chooser-card is-" + tr.color} onClick={() => onPick(key)}>
                  <span className="chooser-name">{tr.name}</span>
                  <span className="chooser-blurb">{tr.blurb}</span>
                  <span className="chooser-meta">{t.meta(tr.steps.length)}</span>
                </button>
              );
            })}
        </div>
        <button type="button" className="chooser-close" onClick={onClose}>
          {t.close}
        </button>
      </div>
    </div>
  );
}

function EndCard({ tour, lang, onClose, onOther, onRestart }) {
  const t = UI[lang];
  const ref = useRef(null);
  useEffect(() => {
    ref.current && ref.current.focus();
  }, []);
  useEscape(onClose);
  return (
    <div className="tour-backdrop" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        className={"endcard is-" + tour.color}
        role="dialog"
        aria-modal="true"
        aria-labelledby="end-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="endcard-band">
          <p className="eyebrow">{t.endEyebrow}</p>
          <h2 id="end-title">{tour.end?.title || (tour.company ? `${t.thanks}, ${tour.company}` : t.thanks)}</h2>
          {tour.end?.text ? (
            <p>{tour.end.text}</p>
          ) : (
            <p>
              {t.seeking}
              {tour.company ? t.wouldLike(tour.company) : ""}
              {t.meet}
            </p>
          )}
        </div>
        <div className="endcard-actions">
          <a className="btn-solid" href={lang === "en" ? cvEn : cvNl} target="_blank" rel="noreferrer">
            {t.cv}
          </a>
          <a className="end-link" href="mailto:rick.j.fortuin@gmail.com">
            rick.j.fortuin@gmail.com
          </a>
          <a className="end-link" href="https://www.linkedin.com/in/rick-fortuin-abb1632a7/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <div className="endcard-more">
          <button type="button" onClick={onOther}>
            {t.other}
          </button>
          <button type="button" onClick={onRestart}>
            {t.again}
          </button>
          <button type="button" onClick={onClose}>
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}

function TourRunner({ tour: rawTour, step, setStep, onStop, onFinish, lang, setLang, siteLang }) {
  const tour = inLang(rawTour, lang);
  const t = UI[lang];
  const navigate = useNavigate();
  const location = useLocation();
  const [rect, setRect] = useState(null);
  const [vw, setVw] = useState(window.innerWidth);
  const [cardBox, setCardBox] = useState(null);
  const [flash, setFlash] = useState(0);
  const [playing, setPlaying] = useState(false);
  const elRef = useRef(null);
  const cardRef = useRef(null);
  const touch = useRef(null);
  const hlCleanup = useRef(() => {});
  const s = inLang(tour.steps[step], lang);
  const last = step === tour.steps.length - 1;
  const dwell = s.media ? DWELL + 6000 : DWELL;

  const goNext = useCallback(() => (last ? onFinish() : setStep(step + 1)), [last, onFinish, setStep, step]);
  const goPrev = useCallback(() => step > 0 && setStep(step - 1), [setStep, step]);

  const measure = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setRect({ top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 });
    setVw(window.innerWidth);
  }, []);

  // naar de juiste pagina, element zoeken, in beeld brengen en de stap laten gebeuren
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    setRect(null);
    setCardBox(null);
    if (location.pathname !== s.route) {
      setFlash((f) => f + 1);
      navigate(s.route);
      return;
    }
    findTarget(s.target).then((el) => {
      if (cancelled) return;
      elRef.current = el;
      if (!el) return setRect({ missing: true });
      [el, el.closest(".reveal"), ...el.querySelectorAll(".reveal")].forEach((n) => n && n.classList.add("is-in"));
      const reduce = reduceMotion();
      const r = el.getBoundingClientRect();
      const behavior = reduce ? "auto" : "smooth";
      if (r.height > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + r.top - 96, behavior });
      else el.scrollIntoView({ block: "center", behavior });
      setTimeout(() => {
        if (cancelled) return;
        measure();
        // woorden oplichten in de taal waarin de pagina nu staat
        const raw = tour.steps[step];
        const hl = siteLang === "en" ? (raw.en && raw.en.highlight) || raw.hlEn || raw.highlight : raw.highlight;
        cleanup = highlight(el, hl);
        hlCleanup.current = cleanup;
        if (s.action === "live") window.dispatchEvent(new CustomEvent("tour-live", { detail: el.id }));
        if (s.action === "open3d") {
          const b = [...el.querySelectorAll("button")].find((x) => x.textContent.includes("3D") && x.getAttribute("aria-pressed") !== "true");
          b && b.click();
        }
      }, reduce ? 50 : 550);
    });
    return () => {
      cancelled = true;
      cleanup();
      if (s.action === "live") window.dispatchEvent(new CustomEvent("tour-live", { detail: null }));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, location.pathname, siteLang]);

  useEffect(() => {
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onStop();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onStop]);

  // automatisch afspelen
  useEffect(() => {
    if (!playing || !rect) return;
    const t = setTimeout(goNext, dwell);
    return () => clearTimeout(t);
  }, [playing, rect, goNext, dwell]);

  useLayoutEffect(() => {
    if (!rect || !cardRef.current) return;
    cardRef.current.focus({ preventScroll: true });
    const b = cardRef.current.getBoundingClientRect();
    setCardBox((prev) => (prev && Math.abs(prev.top - b.top) < 1 && Math.abs(prev.left - b.left) < 1 && Math.abs(prev.height - b.height) < 1 ? prev : { top: b.top, left: b.left, width: b.width, height: b.height }));
  }, [rect]);

  // plek van de uitlegkaart
  const media = !!s.media;
  const CW = media ? 560 : 380;
  let cardStyle = {};
  let docked = true;
  if (rect && !rect.missing && vw >= 700) {
    const vh = window.innerHeight;
    const CH = (cardRef.current && cardRef.current.offsetHeight) || (media ? 540 : 280);
    const top = Math.min(Math.max(80, rect.top), Math.max(80, vh - CH - 16));
    if (rect.left + rect.width + 16 + CW < vw - 16) {
      cardStyle = { top, left: rect.left + rect.width + 16 };
      docked = false;
    } else if (rect.left - 16 - CW > 16) {
      cardStyle = { top, left: rect.left - 16 - CW };
      docked = false;
    } else if (rect.top + rect.height + 14 + CH < vh) {
      cardStyle = { top: rect.top + rect.height + 14, left: Math.min(Math.max(16, rect.left), vw - CW - 16) };
      docked = false;
    } else if (rect.top - 14 - CH > 72) {
      cardStyle = { top: rect.top - 14 - CH, left: Math.min(Math.max(16, rect.left), vw - CW - 16) };
      docked = false;
    }
  }
  if (!docked) cardStyle.width = CW;

  // blauwdruklijn van het onderdeel naar de uitleg
  let line = null;
  if (rect && !rect.missing && !docked && cardBox) {
    const cx = cardBox.left + cardBox.width / 2;
    const cy = cardBox.top + Math.min(cardBox.height / 2, 60);
    const sx = Math.min(Math.max(cx, rect.left), rect.left + rect.width);
    const sy = Math.min(Math.max(cy, rect.top), rect.top + rect.height);
    const ex = cx < rect.left ? cardBox.left + cardBox.width : cx > rect.left + rect.width ? cardBox.left : cx;
    const ey = cy < rect.top ? cardBox.top + cardBox.height : cy > rect.top + rect.height ? cardBox.top : cy;
    if (Math.hypot(ex - sx, ey - sy) > 8) line = { sx, sy, ex, ey };
  }

  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) dx < 0 ? goNext() : goPrev();
    touch.current = null;
  };

  return (
    <div className={"tour is-" + tour.color}>
      {rect && !rect.missing ? (
        // vier vlakken rond het uitgelichte deel: daarbuiten klikken stopt de rondleiding,
        // het uitgelichte deel zelf blijft bruikbaar (zoals een 3D-model draaien)
        <>
          <div className="tour-shield" style={{ bottom: "auto", height: Math.max(0, rect.top) }} onClick={onStop} />
          <div className="tour-shield" style={{ top: rect.top + rect.height }} onClick={onStop} />
          <div className="tour-shield" style={{ top: rect.top, height: rect.height, right: "auto", width: Math.max(0, rect.left) }} onClick={onStop} />
          <div className="tour-shield" style={{ top: rect.top, height: rect.height, left: rect.left + rect.width }} onClick={onStop} />
        </>
      ) : (
        <div className="tour-shield" onClick={onStop} />
      )}
      {flash > 0 && <div key={flash} className="tour-flash" aria-hidden="true" />}
      {rect && !rect.missing && <div className="tour-spot" style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }} />}
      {line && (
        <svg className="tour-line" aria-hidden="true" key={"l" + step}>
          <line x1={line.sx} y1={line.sy} x2={line.ex} y2={line.ey} pathLength="1" />
          <circle cx={line.sx} cy={line.sy} r="4" />
          <circle cx={line.ex} cy={line.ey} r="4" />
        </svg>
      )}
      {rect && (
        <div
          ref={cardRef}
          tabIndex={-1}
          className={"tour-card" + (docked ? " is-docked" : "") + (media ? " has-media" : "")}
          style={cardStyle}
          role="dialog"
          aria-live="polite"
          aria-label={tour.name}
          lang={lang}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          key={"c" + step}
        >
          <div className="tour-head">
            <span>{tour.short}</span>
            <span className="tour-head-right">
              {setLang && (
                <span className="tour-lang" role="group" aria-label={t.language}>
                  {["nl", "en"].map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={lang === l}
                      onClick={() => {
                        // eerst de gemarkeerde woorden weghalen, dan pas de tekst van de pagina wisselen
                        hlCleanup.current();
                        hlCleanup.current = () => {};
                        setLang(l);
                      }}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </span>
              )}
              <span>
                {step + 1} / {tour.steps.length}
              </span>
            </span>
          </div>
          <div className="tour-dots" aria-label="Stappen">
            {tour.steps.map((st, i) => (
              <button
                key={i}
                type="button"
                aria-current={i === step ? "step" : undefined}
                aria-label={`${t.stepOf} ${i + 1}: ${inLang(st, lang).title}`}
                className={"tour-dot" + (i < step ? " is-done" : i === step ? " is-now" : "")}
                onClick={() => setStep(i)}
              />
            ))}
          </div>
          {playing && <div className="tour-timer" key={"t" + step} style={{ animationDuration: dwell + "ms" }} />}
          <h3 className="tour-title">{s.title}</h3>
          <p className="tour-text">{s.text}</p>
          {s.stats && (
            <div className="tour-stats">
              {s.stats.map((st) => (
                <div key={st.label || st.text} className="tour-stat">
                  {st.text ? <b className="is-text">{st.text}</b> : <CountUp value={st.value} prefix={st.prefix} suffix={st.suffix} />}
                  {st.label && <span>{st.label}</span>}
                </div>
              ))}
            </div>
          )}
          {s.media && (
            <figure className="tour-media">
              <iframe src={s.media.src} title={s.media.label} loading="lazy" className={s.media.tall ? "is-tall" : undefined} style={s.media.ratio ? { aspectRatio: s.media.ratio } : undefined} allowFullScreen />
              <figcaption>{s.media.label}</figcaption>
            </figure>
          )}
          {s.link && (
            <a className="tour-link" href={s.link.href} target="_blank" rel="noreferrer">
              {s.link.label} <span aria-hidden="true">↗</span>
            </a>
          )}
          <div className="tour-actions">
            <div>
              <button type="button" className="tour-skip" onClick={onStop}>
                {t.stop}
              </button>
              <button type="button" className="tour-skip" onClick={() => setPlaying(!playing)} aria-pressed={playing}>
                {playing ? t.pause : t.play}
              </button>
            </div>
            <div>
              {step > 0 && (
                <button type="button" className="tour-btn is-ghost" onClick={goPrev}>
                  {t.prev}
                </button>
              )}
              <button type="button" className="tour-btn" onClick={goNext}>
                {last ? t.done : t.next}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
