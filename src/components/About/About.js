import React from "react";
import Experience from "./Experience";

const skills = [
  ["Werktuigbouwkunde", ["Autodesk Inventor", "Fusion", "3D CAD", "FEM (FEMAP / NX Nastran)", "Technisch tekenen", "Sterkteberekeningen"]],
  ["Automatisering", ["Siemens PLC's", "Robotprogrammering", "Automation Studio", "Regeltechniek", "MATLAB", "FAT / SAT"]],
  ["Data & software", ["Python", "Machine learning (PyTorch)", "Neurale netwerken", "Data-analyse", "VBA", "Excel", "JavaScript / React"]],
  ["Werkwijze", ["Projectmatig werken (IPMA)", "Presentaties maken en geven", "Stakeholdermanagement"]],
];

const interests = ["Machine learning en kunstmatige intelligentie", "Waterpolo", "Bolderen", "Motorsport: Formule 1, Le Mans, simracing"];

function About() {
  return (
    <main className="page">
      <header className="page-head wrap">
        <p className="eyebrow">Over mij</p>
        <h1 className="page-title">Werktuigbouwkundige met een voorliefde voor besturing</h1>
        <p className="lead">
          Ik ben Rick uit Spijkenisse, vierdejaars werktuigbouwkunde aan de Hogeschool Rotterdam met als specialisatie
          industriële automatisering. Het mooiste moment vind ik als iets dat ik heb berekend en getekend ook echt gaat bewegen.
          En als ik iets nieuws tegenkom, wil ik het zelf proberen.
        </p>
      </header>

      <section className="wrap section">
        <Experience />
      </section>

      <section className="wrap section" id="vaardigheden">
        <h2 className="section-title">Vaardigheden</h2>
        <div className="skills">
          {skills.map(([group, items]) => (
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
        <h2 className="section-title">Buiten de studie</h2>
        <ul className="plain-list">
          {interests.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <blockquote className="quote">“Begin met wat interessant is, dan leer je vanzelf nieuwe dingen.”</blockquote>
      </section>
    </main>
  );
}

export default About;
