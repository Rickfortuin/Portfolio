import React from "react";
import ProjectCard from "./ProjectCards";
import { recent, older } from "../../data/projects";
import { useLang } from "../../i18n";

function Projects() {
  const { lang } = useLang();
  const en = lang === "en";
  return (
    <main className="page">
      <header className="page-head wrap">
        <p className="eyebrow">{en ? "Projects" : "Projecten"}</p>
        <h1 className="page-title">{en ? "What I have built, calculated and programmed" : "Wat ik heb gebouwd, berekend en geprogrammeerd"}</h1>
        <p className="lead">
          {en
            ? "From a lift table in year 1 to a programme plan in year 4. Here you can see, project by project, what I made and how I grew along the way."
            : "Van een heftafel in jaar 1 tot een programmaplan in jaar 4. Hier zie je project voor project wat ik heb gemaakt, en hoe ik daarin ben gegroeid."}
        </p>
      </header>

      <section className="wrap section">
        <h2 className="section-title">{en ? "Recent projects" : "Recente projecten"}</h2>
        <div className="pgrid pgrid--recent">
          {recent.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="section-title">{en ? "Older projects" : "Oudere projecten"}</h2>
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
