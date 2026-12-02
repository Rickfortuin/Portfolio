import React, { useState } from "react";
import HeliosAnim from "./HeliosAnim";
import { BsGithub, BsYoutube, BsFillPencilFill, BsEasel, BsFileEarmarkText, BsGlobe2, BsBox, BsImage } from "react-icons/bs";

const LINKS = {
  code: { label: "Code", Icon: BsGithub },
  verslag: { label: "Verslag", Icon: BsFileEarmarkText },
  tekeningen: { label: "Tekeningen", Icon: BsFillPencilFill },
  film: { label: "Film", Icon: BsYoutube },
  presentatie: { label: "Presentatie", Icon: BsEasel },
  website: { label: "Website", Icon: BsGlobe2 },
};

function ProjectCard({ project, compact }) {
  const { id, title, tagline, year, kind, img, text, links, model, orbit, featured, anim } = project;
  const [show3d, setShow3d] = useState(false);
  const [ready, setReady] = useState(false);

  const toggle3d = () => {
    if (!show3d && !ready) {
      import("@google/model-viewer").then(() => setReady(true));
    }
    setShow3d(!show3d);
  };

  return (
    <article id={id} className={"pcard reveal" + (compact ? " pcard--compact" : "") + (featured ? " pcard--featured" : "")} data-year={year}>
      <div className="pcard-img">
        {show3d ? (
          ready ? (
            <model-viewer
              src={model}
              alt={"3D-model van " + title}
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
            <p className="pcard-loading">3D-model laden…</p>
          )
        ) : anim === "helios" ? (
          <HeliosAnim />
        ) : (
          <img src={img} alt="" loading="lazy" />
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
                {show3d ? <BsImage aria-hidden="true" /> : <BsBox aria-hidden="true" />} {show3d ? "Toon foto" : "Bekijk in 3D"}
              </button>
            )}
            {links.map(({ type, href }) => {
              const { label, Icon } = LINKS[type];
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
