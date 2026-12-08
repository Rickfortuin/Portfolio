import React from "react";
import { Link } from "react-router-dom";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import photo from "../../Assets/rick.jpg";
import cvNl from "../../Assets/CV Rick Fortuin-2026.pdf";
import cvEn from "../../Assets/CV Rick Fortuin-2026 EN.pdf";
import ProjectCard from "../Projects/ProjectCards";
import { recent } from "../../data/projects";
import { useTour } from "../Tour/Tour";
import { useLang } from "../../i18n";

const facts = {
  nl: [
    ["Opleiding", "Bachelor Werktuigbouwkunde, Hogeschool Rotterdam (4e jaar)"],
    ["Specialisatie", "Industriële automatisering"],
    ["Werk", "Van Rennes Industrial Automation, parttime"],
    ["Minor", "Programma- en projectmanagement (IPMA-D)"],
    ["Certificaten", "VCA VOL, Cambridge First Certificate"],
  ],
  en: [
    ["Education", "Bachelor Mechanical Engineering, Rotterdam University of Applied Sciences (year 4)"],
    ["Specialisation", "Industrial automation"],
    ["Work", "Van Rennes Industrial Automation, part-time"],
    ["Minor", "Programme and Project Management (IPMA-D)"],
    ["Certificates", "VCA VOL, Cambridge First Certificate"],
  ],
};

const T = {
  nl: {
    status: "Zoekt een afstudeerstage · februari – juli 2027",
    sub: "Ik ben werktuigbouwkundige in opleiding en mijn werk zit precies op de grens van mechanica en besturing. Eerst reken ik een constructie door, daarna laat ik hem bewegen: met een robot, een PLC en de data die eruit komt.",
    tour: "Start rondleiding", projects: "Bekijk projecten", cv: "Download cv",
    eyebrow: "Over mij", introTitle: "Van de Formule 1 naar de fabrieksvloer",
    p1: "Het begon voor de tv. Als kind keek ik naar de Formule 1 en de 24 uur van Le Mans, en vooral wilde ik weten wat er onder die carrosserie gebeurde. Die nieuwsgierigheid is nooit weggegaan. Alleen de machines zijn groter geworden.",
    p2: "Bij Van Rennes Industrial Automation kwam ik binnen als stagiair, en ik ben gebleven. Ik koppel er een robot aan een PLC, bouw calculatietools in VBA en Python en duik in data om te snappen wat een installatie echt doet, van het elektriciteitsnet tot een containerbatterij.",
    p3: "Naast de techniek houd ik van alles eromheen: een plan structureren, mensen meekrijgen en het verhaal helder presenteren. En in mijn vrije tijd zit ik vaak in de wereld van machine learning en AI.",
    more: "Meer over mijn ervaring →", recent: "Recente projecten", all: "Alle projecten →",
    contact: "Zoek je een werktuigbouwkundige die ook de besturing snapt, of heb je gewoon een vraag? Stuur me een bericht.",
  },
  en: {
    status: "Looking for a graduation internship · February – July 2027",
    sub: "I am a mechanical engineer in training, and my work sits right on the border between mechanics and control. First I calculate a structure, then I make it move: with a robot, a PLC and the data that comes out of it.",
    tour: "Start tour", projects: "View projects", cv: "Download CV",
    eyebrow: "About me", introTitle: "From Formula 1 to the factory floor",
    p1: "It started in front of the TV. As a kid I watched Formula 1 and the 24 Hours of Le Mans, and above all I wanted to know what was happening under the bodywork. That curiosity never went away. Only the machines have become bigger.",
    p2: "I joined Van Rennes Industrial Automation as an intern, and I stayed. I integrate a robot with a PLC, build calculation tools in VBA and Python and dive into data to understand what an installation really does, from the electricity grid to a container battery.",
    p3: "Besides the technology, I love everything around it: structuring a plan, bringing people along and presenting the story clearly. And in my spare time I often explore the world of machine learning and AI.",
    more: "More about my experience →", recent: "Recent projects", all: "All projects →",
    contact: "Looking for a mechanical engineer who also understands the controls, or do you just have a question? Send me a message.",
  },
};

function Home() {
  const { openChooser } = useTour();
  const { lang } = useLang();
  const L = T[lang];
  const cv = lang === "en" ? cvEn : cvNl;
  return (
    <main>
      <section className="hero" id="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              {L.status}
            </p>
            <h1 className="hero-name">
              <span className="hn">Rick</span>
              <span className="hn">Fortuin</span>
            </h1>
            <p className="hero-sub">
              {L.sub}
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-tour" onClick={openChooser}>
                {L.tour}
              </button>
              <Link to="/project" className="btn-solid">
                {L.projects}
              </Link>
              <a href={cv} target="_blank" rel="noreferrer" className="btn-line">
                {L.cv}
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
          <p className="eyebrow">{L.eyebrow}</p>
          <h2 className="section-title">{L.introTitle}</h2>
          <p>{L.p1}</p>
          <p>{L.p2}</p>
          <p>{L.p3}</p>
          <Link to="/about" className="textlink">
            {L.more}
          </Link>
        </div>
        <dl className="facts reveal" id="facts">
          {facts[lang].map(([k, v]) => (
            <div key={k} className="fact">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section" id="recent">
        <div className="section-row">
          <h2 className="section-title">{L.recent}</h2>
          <Link to="/project" className="textlink">
            {L.all}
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
            <p>{L.contact}</p>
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
