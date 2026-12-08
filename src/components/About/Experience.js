import React from "react";
import { useLang, inLang } from "../../i18n";

const werk = [
  {
    periode: "02/2026 – heden",
    titel: "Algemeen medewerker (parttime)",
    plek: "Van Rennes Industrial Automation · Heinenoord",
    punten: [
      "Integreren van een robot met een PLC, als vervolg op mijn stageproject.",
      "Onderhouden, vernieuwen en integreren van calculatietools (VBA- en Python-macro’s).",
      "Data-analyse om inzicht te geven in het gedrag van het elektriciteitsnet.",
      "Een IoT-PLC gediagnosticeerd, waardoor er weer inzicht kwam in de technische staat van een containerbatterij.",
    ],
    en: {
      periode: "02/2026 – present",
      titel: "General employee (part-time)",
      punten: [
        "Integrating a robot with a PLC, as a follow-up to my internship project.",
        "Maintaining, renewing and integrating calculation tools (VBA and Python macros).",
        "Data analysis to give insight into the behaviour of the electricity grid.",
        "Diagnosed an IoT PLC, which restored insight into the technical condition of a container battery.",
      ],
    },
  },
  {
    periode: "09/2025 – 01/2026",
    titel: "Stagiair",
    plek: "Van Rennes Industrial Automation · Heinenoord",
    punten: [
      "Twee projecten op het gebied van robotprogrammering en -simulatie.",
      "3D CAD-ontwerp van onderdelen voor de robotopstelling.",
    ],
    en: {
      titel: "Intern",
      punten: ["Two projects in robot programming and simulation.", "3D CAD design of parts for the robot setup."],
    },
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7498639527956226048?collapsed=1",
  },
  {
    periode: "06/2024 – 08/2024",
    id: "xp-tru-marine",
    titel: "Monteur",
    plek: "Tru-Marine · Rotterdam",
    punten: [
      "Demonteren, reinigen, inspecteren en monteren van scheepsturbo’s.",
    ],
    en: { titel: "Mechanic", punten: ["Dismantling, cleaning, inspecting and reassembling ship turbochargers."] },
  },
  {
    periode: "09/2021 – 06/2025",
    titel: "Medewerker publieksservice (parttime)",
    plek: "Theater de Stoep · Spijkenisse",
    punten: [],
    en: { titel: "Customer service employee (part-time)" },
  },
];

const opleiding = [
  {
    periode: "2023 – heden",
    titel: "Bachelor Werktuigbouwkunde",
    plek: "Hogeschool Rotterdam · specialisatie industriële automatisering",
    en: { periode: "2023 – present", titel: "Bachelor Mechanical Engineering", plek: "Rotterdam University of Applied Sciences · specialisation industrial automation" },
  },
  {
    periode: "2026 – heden",
    titel: "Minor Programma- en projectmanagement",
    plek: "Hogeschool Rotterdam · voorbereiding op IPMA-D",
    en: { periode: "2026 – present", titel: "Minor Programme and Project Management", plek: "Rotterdam University of Applied Sciences · preparing for IPMA-D" },
  },
];

const certificaten = [
  ["VCA VOL", "06/2024 · geldig t/m 06/2034", "06/2024 · valid until 06/2034"],
  ["Cambridge First Certificate in English", "06/2020", "06/2020"],
  ["IPMA-D", "in voorbereiding", "in preparation"],
];

function Item({ id, periode, titel, plek, punten, embed, lang }) {
  return (
    <div id={id} className="xp-item reveal">
      <div className="xp-date">{periode}</div>
      <div>
        <div className="xp-title">{titel}</div>
        <div className="xp-place">{plek}</div>
        {punten && punten.length > 0 && (
          <ul className="xp-list">
            {punten.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        {embed && (
          <div className="xp-embed">
            <iframe src={embed} title={lang === "en" ? "Van Rennes post on LinkedIn about the robot cell" : "Post van Van Rennes op LinkedIn over de robotcel"} loading="lazy" allowFullScreen />
          </div>
        )}
      </div>
    </div>
  );
}

function Experience() {
  const { lang } = useLang();
  const en = lang === "en";
  return (
    <div className="xp">
      <div id="werkervaring">
        <h2 className="section-title">{en ? "Work experience" : "Werkervaring"}</h2>
        {werk.map((w) => (
          <Item key={w.titel + w.periode} {...inLang(w, lang)} lang={lang} />
        ))}
      </div>
      <div>
        <h2 className="section-title">{en ? "Education" : "Opleiding"}</h2>
        {opleiding.map((o) => (
          <Item key={o.titel} {...inLang(o, lang)} lang={lang} />
        ))}
        <div id="certificaten" className="xp-gap">
          <h2 className="section-title">{en ? "Certificates" : "Certificaten"}</h2>
          {certificaten.map(([naam, info, infoEn]) => (
            <div className="xp-cert" key={naam}>
              {naam} <span>{en ? infoEn : info}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
