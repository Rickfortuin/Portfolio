import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TOURS } from "./tours";

const TourContext = createContext(null);
export const useTour = () => useContext(TourContext);

const PAD = 10;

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

export function TourProvider({ children }) {
  const [chooser, setChooser] = useState(false);
  const [tourKey, setTourKey] = useState(null);
  const [step, setStep] = useState(0);

  const openChooser = useCallback(() => setChooser(true), []);
  const start = useCallback((key) => {
    setChooser(false);
    setStep(0);
    setTourKey(key);
  }, []);
  const stop = useCallback(() => setTourKey(null), []);

  return (
    <TourContext.Provider value={{ openChooser }}>
      {children}
      {chooser && <Chooser onPick={start} onClose={() => setChooser(false)} />}
      {tourKey && <TourRunner tour={TOURS[tourKey]} step={step} setStep={setStep} onStop={stop} />}
    </TourContext.Provider>
  );
}

function Chooser({ onPick, onClose }) {
  const first = useRef(null);
  useEffect(() => {
    first.current && first.current.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="tour-backdrop" onClick={onClose}>
      <div
        className="chooser"
        role="dialog"
        aria-modal="true"
        aria-labelledby="chooser-title"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="eyebrow">Rondleiding</p>
        <h2 id="chooser-title" className="section-title">Waar wil je meer over weten?</h2>
        <div className="chooser-grid">
          {Object.entries(TOURS).map(([key, t], i) => (
            <button
              key={key}
              ref={i === 0 ? first : null}
              type="button"
              className={"chooser-card is-" + t.color}
              onClick={() => onPick(key)}
            >
              <span className="chooser-name">{t.name}</span>
              <span className="chooser-blurb">{t.blurb}</span>
              <span className="chooser-meta">{t.steps.length} stappen · ±1 minuut</span>
            </button>
          ))}
        </div>
        <button type="button" className="chooser-close" onClick={onClose}>
          Sluiten
        </button>
      </div>
    </div>
  );
}

function TourRunner({ tour, step, setStep, onStop }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [rect, setRect] = useState(null);
  const [vw, setVw] = useState(window.innerWidth);
  const elRef = useRef(null);
  const cardRef = useRef(null);
  const s = tour.steps[step];
  const last = step === tour.steps.length - 1;

  const measure = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setRect({ top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 });
    setVw(window.innerWidth);
  }, []);

  // naar de juiste pagina, element zoeken en in beeld brengen
  useEffect(() => {
    let cancelled = false;
    setRect(null);
    if (location.pathname !== s.route) {
      navigate(s.route);
      return;
    }
    findTarget(s.target).then((el) => {
      if (cancelled) return;
      elRef.current = el;
      if (!el) return setRect({ missing: true });
      // zorg dat het element zichtbaar is, ook als het nog niet in beeld was geschoven
      [el, el.closest(".reveal"), ...el.querySelectorAll(".reveal")].forEach((n) => n && n.classList.add("is-in"));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const r = el.getBoundingClientRect();
      const behavior = reduce ? "auto" : "smooth";
      if (r.height > window.innerHeight * 0.6) {
        window.scrollTo({ top: window.scrollY + r.top - 96, behavior });
      } else {
        el.scrollIntoView({ block: "center", behavior });
      }
      setTimeout(() => !cancelled && measure(), reduce ? 50 : 550);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, location.pathname]);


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
      if (e.key === "ArrowRight" && !last) setStep(step + 1);
      if (e.key === "ArrowLeft" && step > 0) setStep(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, last, setStep, onStop]);

  useLayoutEffect(() => {
    rect && cardRef.current && cardRef.current.focus({ preventScroll: true });
  }, [rect]);

  // plek van de uitlegkaart: naast het element als er ruimte is, anders onder/boven; op smalle schermen onderaan
  let cardStyle = {};
  let docked = true;
  if (rect && !rect.missing && vw >= 700) {
    const vh = window.innerHeight;
    const CW = 380;
    const CH = (cardRef.current && cardRef.current.offsetHeight) || 240;
    const top = Math.min(Math.max(80, rect.top), vh - CH - 16);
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

  return (
    <div className={"tour is-" + tour.color}>
      <div className="tour-shield" onClick={onStop} />
      {rect && !rect.missing && (
        <div className="tour-spot" style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }} />
      )}
      {rect && (
        <div
          ref={cardRef}
          tabIndex={-1}
          className={"tour-card" + (docked ? " is-docked" : "")}
          style={cardStyle}
          role="dialog"
          aria-live="polite"
          aria-label={tour.name}
        >
          <div className="tour-head">
            <span>{tour.short}</span>
            <span>
              {step + 1} / {tour.steps.length}
            </span>
          </div>
          <div className="tour-bar">
            <i style={{ width: ((step + 1) / tour.steps.length) * 100 + "%" }} />
          </div>
          <h3 className="tour-title">{s.title}</h3>
          <p className="tour-text">{s.text}</p>
          <div className="tour-actions">
            <button type="button" className="tour-skip" onClick={onStop}>
              Stoppen
            </button>
            <div>
              {step > 0 && (
                <button type="button" className="tour-btn is-ghost" onClick={() => setStep(step - 1)}>
                  Vorige
                </button>
              )}
              <button type="button" className="tour-btn" onClick={() => (last ? onStop() : setStep(step + 1))}>
                {last ? "Afronden" : "Volgende"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
