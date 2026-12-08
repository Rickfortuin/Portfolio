import React from "react";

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
  },
  {
    periode: "09/2025 – 01/2026",
    titel: "Stagiair",
    plek: "Van Rennes Industrial Automation · Heinenoord",
    punten: [
      "Twee projecten op het gebied van robotprogrammering en -simulatie.",
      "3D CAD-ontwerp van onderdelen voor de robotopstelling.",
    ],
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
  },
  {
    periode: "09/2021 – 06/2025",
    titel: "Medewerker publieksservice (parttime)",
    plek: "Theater de Stoep · Spijkenisse",
    punten: [],
  },
];

const opleiding = [
  {
    periode: "2023 – heden",
    titel: "Bachelor Werktuigbouwkunde",
    plek: "Hogeschool Rotterdam · specialisatie industriële automatisering",
  },
  {
    periode: "2026 – heden",
    titel: "Minor Programma- en projectmanagement",
    plek: "Hogeschool Rotterdam · voorbereiding op IPMA-D",
  },
];

const certificaten = [
  ["VCA VOL", "06/2024 · geldig t/m 06/2034"],
  ["Cambridge First Certificate in English", "06/2020"],
  ["IPMA-D", "in voorbereiding"],
];

function Item({ id, periode, titel, plek, punten, embed }) {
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
            <iframe src={embed} title="Post van Van Rennes op LinkedIn over de robotcel" loading="lazy" allowFullScreen />
          </div>
        )}
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div className="xp">
      <div id="werkervaring">
        <h2 className="section-title">Werkervaring</h2>
        {werk.map((w) => (
          <Item key={w.titel + w.periode} {...w} />
        ))}
      </div>
      <div>
        <h2 className="section-title">Opleiding</h2>
        {opleiding.map((o) => (
          <Item key={o.titel} {...o} />
        ))}
        <div id="certificaten" className="xp-gap">
          <h2 className="section-title">Certificaten</h2>
          {certificaten.map(([naam, info]) => (
            <div className="xp-cert" key={naam}>
              {naam} <span>{info}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
