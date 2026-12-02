import React from "react";
import ProjectCard from "./ProjectCards";
import { recent, older } from "../../data/projects";

function Projects() {
  return (
    <main className="page">
      <header className="page-head wrap">
        <p className="eyebrow">Projecten</p>
        <h1 className="page-title">Wat ik heb gebouwd, berekend en geprogrammeerd</h1>
        <p className="lead">
          School- en eigen projecten uit mijn opleiding werktuigbouwkunde aan de Hogeschool Rotterdam, van nieuw naar oud.
        </p>
      </header>

      <section className="wrap section">
        <h2 className="section-title">Recente projecten</h2>
        <div className="pgrid">
          {recent.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="section-title">Oudere projecten</h2>
        <div className="pgrid pgrid--older">
          {older.map((p) => (
            <ProjectCard key={p.title} project={p} compact />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Projects;
