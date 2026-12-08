import React, { useEffect, useRef, useState } from "react";
import HeliosAnim from "./HeliosAnim";
import { useLang, inLang } from "../../i18n";
import { BsGithub, BsYoutube, BsFillPencilFill, BsEasel, BsFileEarmarkText, BsGlobe2, BsBox, BsImage, BsPlayFill, BsLinkedin, BsFileEarmarkImage } from "react-icons/bs";

const LINKS = {
  code: { label: "Code", en: "Code", Icon: BsGithub },
  verslag: { label: "Verslag", en: "Report (Dutch)", Icon: BsFileEarmarkText },
  tekeningen: { label: "Tekeningen", en: "Drawings", Icon: BsFillPencilFill },
  film: { label: "Film", en: "Film", Icon: BsYoutube },
  presentatie: { label: "Presentatie", en: "Presentation (Dutch)", Icon: BsEasel },
  website: { label: "Website", en: "Website", Icon: BsGlobe2 },
  poster: { label: "Poster", en: "Poster (Dutch)", Icon: BsFileEarmarkImage },
  linkedin: { label: "Post op LinkedIn", en: "Post on LinkedIn", Icon: BsLinkedin },
};

let modelViewerLaden = null;
const laadModelViewer = () => (modelViewerLaden = modelViewerLaden || import("@google/model-viewer"));

/* Wat er onder de muis verschijnt: de Helios-animatie, een ingesloten pagina of het 3D-model. */
function LivePreview({ hover, model, orbit, zoom, title, onReady, en }) {
  const ref = useRef(null);
  const [mv, setMv] = useState(false);

  useEffect(() => {
    if (hover === "helios") onReady();
    if (hover === "model") laadModelViewer().then(() => setMv(true));
  }, [hover, onReady]);

  useEffect(() => {
    const el = ref.current;
    if (!mv || !el) return undefined;
    const klaar = () => onReady();
    if (el.loaded) klaar();
    el.addEventListener("load", klaar);
    return () => el.removeEventListener("load", klaar);
  }, [mv, onReady]);

  if (hover === "helios") return <HeliosAnim />;
  if (hover === "model")
    return mv ? (
      <model-viewer
        ref={ref}
        src={model}
        alt=""
        auto-rotate=""
        auto-rotate-delay="0"
        rotation-per-second="40deg"
        interaction-prompt="none"
        camera-orbit={(orbit || "-40deg 72deg auto").replace(/auto$/, zoom || "82%")}
        min-camera-orbit="auto auto 5%"
        field-of-view="24deg"
        shadow-intensity="1"
        exposure="1.1"
        environment-image="neutral"
        class="pcard-3d"
      ></model-viewer>
    ) : null;
  if (hover && hover.iframe)
    return <iframe src={hover.iframe} title={(en ? "Animation: " : "Animatie: ") + title} tabIndex={-1} loading="eager" onLoad={onReady} />;
  return null;
}

function ProjectCard({ project, compact }) {
  const { lang } = useLang();
  const en = lang === "en";
  const { id, title, tagline, year, kind, img, logo, logoText, text, links, model, orbit, zoom, featured, hover } = inLang(project, lang);
  const [show3d, setShow3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [hot, setHot] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState(false);
  const leaveTimer = useRef(null);
  const doorTour = useRef(false);

  const toggle3d = () => {
    if (!show3d && !ready) laadModelViewer().then(() => setReady(true));
    setShow3d(!show3d);
  };

  const aan = () => {
    if (!hover) return;
    clearTimeout(leaveTimer.current);
    setHot(true);
    setMounted(true);
  };
  const uit = () => {
    if (!hover) return;
    setHot(false);
    // na de vervaging weghalen, zodat er niets op de achtergrond blijft rekenen
    leaveTimer.current = setTimeout(() => {
      setMounted(false);
      setLive(false);
    }, 450);
  };
  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  // de rondleiding kan de animatie of het draaiende model zelf aanzetten
  useEffect(() => {
    if (!hover) return undefined;
    const opTour = (e) => {
      if (e.detail === id) {
        doorTour.current = true;
        aan();
      } else if (doorTour.current) {
        doorTour.current = false;
        uit();
      }
    };
    window.addEventListener("tour-live", opTour);
    return () => window.removeEventListener("tour-live", opTour);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover, id]);
  const onReady = React.useCallback(() => setLive(true), []);

  // aanraakschermen hebben geen hover: tikken op het beeld zet de animatie aan of uit
  const tik = (e) => {
    if (!hover || show3d || e.nativeEvent.pointerType === "mouse") return;
    hot ? uit() : aan();
  };

  return (
    <article
      id={id}
      className={"pcard reveal" + (compact ? " pcard--compact" : "") + (featured ? " pcard--featured" : "")}
      data-year={year}
      onMouseEnter={aan}
      onMouseLeave={() => !doorTour.current && uit()}
    >
      <div className={"pcard-img" + (logo ? " pcard-img--logo" : "") + (hover ? " has-live" : "") + (hot && live ? " is-live" : "")} onPointerUp={tik}>
        {show3d ? (
          ready ? (
            <model-viewer
              src={model}
              alt={(en ? "3D model of " : "3D-model van ") + title}
              camera-controls=""
              auto-rotate=""
              camera-orbit={orbit || "-40deg 72deg auto"}
              field-of-view="24deg"
              shadow-intensity="1"
              exposure="1.1"
              environment-image="neutral"
              touch-action="pan-y"
              class="pcard-3d"
            ></model-viewer>
          ) : (
            <p className="pcard-loading">{en ? "Loading 3D model…" : "3D-model laden…"}</p>
          )
        ) : (
          <>
            {logo ? (
              <div className="pcard-logo">
                <img src={logo} alt={title + " logo"} />
                <span>{logoText || title}</span>
              </div>
            ) : (
              <img src={img} alt="" loading="lazy" />
            )}
            {hover && (
              <div className="pcard-live" aria-hidden="true">
                {mounted && <LivePreview hover={hover} model={model} orbit={orbit} zoom={zoom} title={title} onReady={onReady} en={en} />}
              </div>
            )}
            {hover && (
              <span className="pcard-hint" aria-hidden="true">
                {hover === "model" ? <BsBox /> : <BsPlayFill />} {hover === "model" ? "3D" : en ? "Animation" : "Animatie"}
              </span>
            )}
          </>
        )}
      </div>
      <div className="pcard-body">
        <div className="pcard-tags">
          <span className="tag tag--year">{year}</span>
          <span className="tag">{kind}</span>
        </div>
        <h3 className="pcard-title">{title}</h3>
        {tagline && <p className="pcard-tagline">{tagline}</p>}
        <p className="pcard-text">{text}</p>
        {(links.length > 0 || model) && (
          <div className="pcard-links">
            {model && (
              <button type="button" className="plink plink-btn" onClick={toggle3d} aria-pressed={show3d}>
                {show3d ? <BsImage aria-hidden="true" /> : <BsBox aria-hidden="true" />} {show3d ? (en ? "Show photo" : "Toon foto") : en ? "View in 3D" : "Bekijk in 3D"}
              </button>
            )}
            {links.map(({ type, href }) => {
              const { label: nl, en: enLabel, Icon } = LINKS[type];
              const label = en ? enLabel : nl;
              return (
                <a key={type} href={href} target="_blank" rel="noreferrer" className="plink">
                  <Icon aria-hidden="true" /> {label}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
