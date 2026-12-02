import React from "react";
import { Link } from "react-router-dom";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import photo from "../../Assets/rick.jpg";
import cv from "../../Assets/CV Rick Fortuin-2026.pdf";
import ProjectCard from "../Projects/ProjectCards";
import { recent } from "../../data/projects";
import { useTour } from "../Tour/Tour";

const facts = [
  ["Opleiding", "Bachelor Werktuigbouwkunde, Hogeschool Rotterdam (4e jaar)"],
  ["Specialisatie", "Industriële automatisering"],
  ["Werk", "Van Rennes Industrial Automation, parttime"],
  ["Minor", "Programma- en projectmanagement (IPMA-D)"],
  ["Certificaten", "VCA VOL, Cambridge First Certificate"],
];

function Home() {
  const { openChooser } = useTour();
  return (
    <main>
      <section className="hero" id="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              Zoekt een afstudeerstage · februari – juli 2027
            </p>
            <h1 className="hero-name">
              <span className="hn">Rick</span>
              <span className="hn">Fortuin</span>
            </h1>
            <p className="hero-sub">
              Ik ben werktuigbouwkundige in opleiding en mijn werk zit precies op de grens van mechanica en besturing. Eerst
              reken ik een constructie door, daarna laat ik hem bewegen: met een robot, een PLC en de data die eruit komt.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-tour" onClick={openChooser}>
                Start rondleiding
              </button>
              <Link to="/project" className="btn-solid">
                Bekijk projecten
              </Link>
              <a href={cv} target="_blank" rel="noreferrer" className="btn-line">
                Download cv
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <img src={photo} alt="Rick Fortuin" />
          </figure>
        </div>
      </section>

      <section className="wrap section intro">
        <div>
          <p className="eyebrow">Over mij</p>
          <h2 className="section-title">Van de Formule 1 naar de fabrieksvloer</h2>
          <p>
            Het begon voor de tv. Als kind keek ik naar de Formule 1 en de 24 uur van Le Mans, en vooral wilde ik weten wat er
            onder die carrosserie gebeurde. Die nieuwsgierigheid is nooit weggegaan. Alleen de machines zijn groter geworden.
          </p>
          <p>
            Bij Van Rennes Industrial Automation kwam ik binnen als stagiair, en ik ben gebleven. Ik koppel er een robot aan een
            PLC, bouw calculatietools in VBA en Python en duik in data om te snappen wat een installatie echt doet, van het
            elektriciteitsnet tot een containerbatterij.
          </p>
          <p>
            Naast de techniek houd ik van alles eromheen: een plan structureren, mensen meekrijgen en het verhaal helder
            presenteren. En in mijn vrije tijd zit ik vaak in de wereld van machine learning en AI.
          </p>
          <Link to="/about" className="textlink">
            Meer over mijn ervaring →
          </Link>
        </div>
        <dl className="facts reveal" id="facts">
          {facts.map(([k, v]) => (
            <div key={k} className="fact">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section" id="recent">
        <div className="section-row">
          <h2 className="section-title">Recente projecten</h2>
          <Link to="/project" className="textlink">
            Alle projecten →
          </Link>
        </div>
        <div className="pgrid pgrid--recent">
          {recent.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap contact-inner">
          <div>
            <h2 className="section-title">Contact</h2>
            <p>Zoek je een werktuigbouwkundige die ook de besturing snapt, of heb je gewoon een vraag? Stuur me een bericht.</p>
          </div>
          <ul className="contact-links">
            <li>
              <a href="mailto:rick.j.fortuin@gmail.com">
                <AiOutlineMail aria-hidden="true" /> rick.j.fortuin@gmail.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/rick-fortuin-abb1632a7/" target="_blank" rel="noreferrer">
                <FaLinkedinIn aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href="https://github.com/Rickfortuin" target="_blank" rel="noreferrer">
                <AiFillGithub aria-hidden="true" /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Home;
