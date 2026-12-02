import React from "react";
import { BsGithub, BsYoutube, BsFillPencilFill, BsEasel, BsFileEarmarkText, BsGlobe2 } from "react-icons/bs";

const LINKS = {
  code: { label: "Code", Icon: BsGithub },
  verslag: { label: "Verslag", Icon: BsFileEarmarkText },
  tekeningen: { label: "Tekeningen", Icon: BsFillPencilFill },
  film: { label: "Film", Icon: BsYoutube },
  presentatie: { label: "Presentatie", Icon: BsEasel },
  website: { label: "Website", Icon: BsGlobe2 },
};

function ProjectCard({ project, compact }) {
  const { title, year, kind, img, text, links } = project;
  return (
    <article className={"pcard" + (compact ? " pcard--compact" : "")}>
      <div className="pcard-img">
        <img src={img} alt="" loading="lazy" />
      </div>
      <div className="pcard-body">
        <div className="pcard-tags">
          <span className="tag tag--year">{year}</span>
          <span className="tag">{kind}</span>
        </div>
        <h3 className="pcard-title">{title}</h3>
        <p className="pcard-text">{text}</p>
        {links.length > 0 && (
          <div className="pcard-links">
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
