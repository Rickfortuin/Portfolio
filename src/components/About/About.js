import React from "react";
import Experience from "./Experience";
import { useLang } from "../../i18n";

const skillsEn = [
  ["Mechanical engineering", ["Autodesk Inventor", "Fusion", "3D CAD", "FEM (FEMAP / NX Nastran)", "Technical drawing", "Strength calculations"]],
  ["Automation", ["Siemens PLCs", "Robot programming", "Automation Studio", "Control engineering", "MATLAB", "FAT / SAT"]],
  ["Data & software", ["Python", "Machine learning (PyTorch)", "Neural networks", "Data analysis", "VBA", "Excel", "JavaScript / React"]],
  ["Way of working", ["Project-based working (IPMA)", "Creating and giving presentations", "Stakeholder management"]],
];
const interestsEn = ["Machine learning and artificial intelligence", "Water polo", "Bouldering", "Motorsport: Formula 1, Le Mans, sim racing"];

const skills = [
  ["Werktuigbouwkunde", ["Autodesk Inventor", "Fusion", "3D CAD", "FEM (FEMAP / NX Nastran)", "Technisch tekenen", "Sterkteberekeningen"]],
  ["Automatisering", ["Siemens PLC's", "Robotprogrammering", "Automation Studio", "Regeltechniek", "MATLAB", "FAT / SAT"]],
  ["Data & software", ["Python", "Machine learning (PyTorch)", "Neurale netwerken", "Data-analyse", "VBA", "Excel", "JavaScript / React"]],
  ["Werkwijze", ["Projectmatig werken (IPMA)", "Presentaties maken en geven", "Stakeholdermanagement"]],
];

const interests = ["Machine learning en kunstmatige intelligentie", "Waterpolo", "Bolderen", "Motorsport: Formule 1, Le Mans, simracing"];

function About() {
  const { lang } = useLang();
  const en = lang === "en";
  return (
    <main className="page">
      <header className="page-head wrap">
        <p className="eyebrow">{en ? "About me" : "Over mij"}</p>
        <h1 className="page-title">{en ? "Mechanical engineer with a passion for control systems" : "Werktuigbouwkundige met een voorliefde voor besturing"}</h1>
        <p className="lead">
          {en
            ? "I'm Rick from Spijkenisse, a fourth-year mechanical engineering student at Rotterdam University of Applied Sciences, specialising in industrial automation. My favourite moment is when something I calculated and drew actually starts to move. And when I come across something new, I want to try it myself."
            : "Ik ben Rick uit Spijkenisse, vierdejaars werktuigbouwkunde aan de Hogeschool Rotterdam met als specialisatie industriële automatisering. Het mooiste moment vind ik als iets dat ik heb berekend en getekend ook echt gaat bewegen. En als ik iets nieuws tegenkom, wil ik het zelf proberen."}
        </p>
      </header>

      <section className="wrap section">
        <Experience />
      </section>

      <section className="wrap section" id="vaardigheden">
        <h2 className="section-title">{en ? "Skills" : "Vaardigheden"}</h2>
        <div className="skills">
          {(en ? skillsEn : skills).map(([group, items]) => (
            <div key={group} className="skill-group reveal">
              <h3 className="label">{group}</h3>
              <ul className="tags">
                {items.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="section-title">{en ? "Outside of my studies" : "Buiten de studie"}</h2>
        <ul className="plain-list">
          {(en ? interestsEn : interests).map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <blockquote className="quote">{en ? "“Start with what interests you, and you will learn new things along the way.”" : "“Begin met wat interessant is, dan leer je vanzelf nieuwe dingen.”"}</blockquote>
      </section>
    </main>
  );
}

export default About;
