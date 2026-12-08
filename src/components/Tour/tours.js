// Rondleidingen. Elke stap: pagina (route), element (target), titel en tekst.
// Optioneel per stap:
//   action: "open3d"                      opent het 3D-model in de kaart
//   highlight: ["woorden"]                laat woorden in het element oplichten
//   stats: [{ value, prefix, suffix, label }]  cijfers die optellen in de uitleg
//   media: { src, label }                 laat een stuk presentatie of demo zien in de uitleg
// Rondleidingen met hidden: true staan niet in het keuzemenu, maar zijn te openen via ?tour=naam

const P = process.env.PUBLIC_URL || "";
const HEFTAFEL_MORPH = { src: P + "/heftafel/index.html?embed=1&start=5&auto=1", label: "Fragment uit de eindpresentatie: de morph-overgangen in 3D" };
const ROBOTCEL_VIDEO = { src: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7498639527956226048?compact=1", label: "Video van Van Rennes op LinkedIn", ratio: "504 / 399" };
const CAMPUS_DEMO = { src: P + "/ai-datacampus.html#21", label: "Werkende demo van het campusplatform" };

const S = {
  greencycl: (text, extra = {}) => ({
    route: "/project",
    target: "#p-greencycl",
    title: "GreenCycl: van concept tot besturing",
    text,
    highlight: ["SFC en ladderlogica", "één operator"],
    stats: [{ text: "Van 2 naar 1 operator" }],
    ...extra,
  }),
  vanRennes: (text, extra = {}) => ({
    route: "/about",
    target: "#werkervaring",
    title: "Robot, PLC en data in de praktijk",
    text,
    highlight: ["robot met een PLC", "IoT-PLC", "Data-analyse"],
    ...extra,
  }),
  auto: (text, extra = {}) => ({
    route: "/project",
    target: "#p-auto",
    title: "ESP32 en 3D-ontwerp",
    text,
    action: "open3d",
    ...extra,
  }),
  heftafel: (text, extra = {}) => ({
    route: "/project",
    target: "#p-heftafel",
    title: "Constructie en sterkte",
    text,
    stats: [
      { value: 450, prefix: "> ", suffix: " kg", label: "draagvermogen" },
      { value: 650, label: "stuks in serie" },
    ],
    ...extra,
  }),
  helios: (text, extra = {}) => ({
    route: "/project",
    target: "#p-helios",
    title: "Helios: machine learning aan de PLC",
    text,
    highlight: ["de brug tussen de PLC en de camera", "Rust, voor snelheid en robuustheid"],
    ...extra,
  }),
  ipma: (text, extra = {}) => ({
    route: "/project",
    target: "#p-ipma-d",
    title: "Zelf een leersite gebouwd",
    text,
    highlight: ["spaced repetition", "Practice, People en Perspective"],
    stats: [
      { value: 370, label: "begrippen als kaarten" },
      { value: 181, label: "oefenvragen" },
    ],
    ...extra,
  }),
  robotcel: (text, extra = {}) => ({
    route: "/project",
    target: "#p-robotcel",
    title: "Een robotcel ontworpen",
    text,
    action: "open3d",
    highlight: ["FANUC M-410iB/300"],
    ...extra,
  }),
  campus: (text, extra = {}) => ({
    route: "/project",
    target: "#p-ai-datacampus",
    title: "Stakeholders verbinden",
    text,
    media: CAMPUS_DEMO,
    ...extra,
  }),
};

export const TOURS = {
  algemeen: {
    name: "Algemene rondleiding",
    short: "Algemeen",
    blurb: "Wie ik ben, wat ik doe en wat ik zoek.",
    color: "blue",
    steps: [
      { route: "/", target: "#hero", title: "Welkom", text: "Ik ben Rick, vierdejaars student werktuigbouwkunde met als specialisatie industriële automatisering. Van februari tot en met juli 2027 zoek ik een afstudeerstage." },
      { route: "/", target: "#facts", title: "In het kort", text: "Opleiding, specialisatie, werk, minor en certificaten op een rij." },
      { route: "/", target: "#recent", title: "Recente projecten", text: "Mijn nieuwste projecten: Helios, mijn eigen software voor machine learning aan de PLC, een programmaplan uit de minor, een leersite voor IPMA-D, een toevoermachine voor GreenCycl en mijn afstandbestuurbare auto." },
      { route: "/about", target: "#werkervaring", title: "Werkervaring", text: "Bij Van Rennes Industrial Automation liep ik stage en werk ik nu parttime.", highlight: ["Van Rennes Industrial Automation"] },
      { route: "/about", target: "#vaardigheden", title: "Vaardigheden", text: "Van CAD en sterkteberekeningen tot PLC's, Python en projectmatig werken." },
      { route: "/resume", target: "#cv", title: "Mijn cv", text: "Hier kun je mijn cv bekijken en als pdf downloaden." },
    ],
  },
  technisch: {
    name: "Technische rondleiding",
    short: "Technisch",
    blurb: "Machines, besturingen, constructies en code.",
    color: "cyan",
    steps: [
      S.greencycl("Een machine die de toevoer naar een granulaatlijn automatiseert, met zijarmen met zuignappen, een V-mes en een lineaire actuator. Ik programmeerde de besturing in SFC en ladderlogica."),
      S.robotcel("Tijdens mijn stage ontwierp ik deze robotcel zelf in 3D, met een FANUC-robot op een stalen frame als fundering. Het model draait nu voor je, pak het gerust vast."),
      S.vanRennes("Bij Van Rennes koppel ik een robot aan een PLC, bouw ik calculatietools in VBA en Python, analyseerde ik data van het elektriciteitsnet en diagnosticeerde ik een IoT-PLC van een containerbatterij."),
      S.helios("Mijn eigen software: de brug tussen de PLC en de camera, met de nieuwste ontwikkelingen in machine learning. De kern is geschreven in Rust, voor snelheid en robuustheid. Beweeg over het logo om het in actie te zien."),
      S.auto("Een auto die je met je smartphone bestuurt via een ESP32. Het 3D-model draait nu voor je. Pak het vast om het zelf te draaien."),
      { route: "/project", target: "#p-sorteermachine", title: "Mechatronica", text: "Een sorteermachine op een Raspberry Pico met MicroPython, met ontwerprapport en tekenpakket.", highlight: ["Raspberry Pico en MicroPython"] },
      S.heftafel("Een heftafel voor motorfietsen, doorgerekend op mechanische belasting en volledig uitgetekend. Hieronder zie je het 3D-model uit de eindpresentatie, live in je browser.", { media: HEFTAFEL_MORPH }),
      { route: "/about", target: "#vaardigheden", title: "Gereedschap", text: "Inventor, FEM, Siemens PLC's, MATLAB, Python en PyTorch: de tools waarmee ik dit werk doe.", highlight: ["Siemens PLC's", "FEM (FEMAP / NX Nastran)", "Machine learning (PyTorch)"] },
    ],
  },
  professioneel: {
    name: "Professionele ontwikkeling",
    short: "Professioneel",
    blurb: "Leiding geven, samenwerken en presenteren.",
    color: "orange",
    steps: [
      { route: "/project", target: "#p-heftafel", title: "Eerste keer projectleider", text: "In jaar 1 was ik projectleider van dit project en leidde ik de groep naar een 8.", highlight: ["projectleider", "8"], stats: [{ value: 8, label: "eindcijfer van de groep" }] },
      S.vanRennes("Na mijn stage bij Van Rennes ben ik er parttime blijven werken, nu ook met data-analyse en diagnose van installaties.", { title: "Van stagiair naar medewerker" }),
      { route: "/project", target: "#p-ai-datacampus", title: "Projectmatig werken", text: "In de minor Programma- en projectmanagement schreven we een programmaplan volgens IPMA ICB4, met gemeente, onderwijs en bedrijfsleven als stakeholders.", highlight: ["IPMA ICB4"] },
      { route: "/project", target: "#p-ai-datacampus", title: "Presenteren", text: "Ik maak en geef graag presentaties. Voor dit plan maakte ik een interactieve presentatie met een werkende demo. Hieronder zie je die demo.", media: CAMPUS_DEMO },
      S.ipma("Voor IPMA-D leer ik niet alleen uit het boek: ik bouwde er een eigen leersite voor. Mijn samenvatting werd kaarten met spaced repetition en oefenvragen, met voortgang per competentiegebied.", { title: "IPMA-D: leren op mijn eigen manier" }),
      { route: "/about", target: "#certificaten", title: "Certificaten", text: "VCA VOL, Cambridge First Certificate in English en IPMA-D, waar ik me nu op voorbereid." },
    ],
  },

  // ---------- per bedrijf, via ?tour=... ----------
  haskoning: {
    hidden: true,
    company: "Haskoning",
    name: "Rondleiding voor Haskoning",
    short: "Haskoning",
    color: "orange",
    steps: [
      { route: "/", target: "#hero", title: "Welkom, Haskoning", text: "Fijn dat u kijkt. Op de Mechanical Engineering Student Day raakte ik enthousiast over uw Industry-tak, en vooral over het werken als consultant dicht bij de klant. In een paar stappen laat ik zien waarom ik daar goed zou passen." },
      S.greencycl("Voor GreenCycl automatiseerden we de toevoer van een recyclinglijn: van probleemanalyse en conceptkeuze tot een werkend proof of concept. Precies het traject van idee tot productie waarin Haskoning fabrikanten begeleidt. Het 3D-model draait nu voor u, en u kunt het zelf ronddraaien.", { title: "Een productielijn slimmer maken", action: "open3d" }),
      S.robotcel("Tijdens mijn stage bij Van Rennes ontwierp ik deze robotcel in 3D, met een FANUC-robot op een stalen frame als fundering. Het model draait nu voor u, en u kunt het zelf ronddraaien.", { title: "Een robotcel ontworpen" }),
      S.vanRennes("Bij Van Rennes werk ik aan echte installaties: een robot koppelen aan een PLC, data van het elektriciteitsnet analyseren en een IoT-PLC diagnosticeren. Automatisering en data, de bouwstenen van digitale productie.", { title: "Automatisering en data in de praktijk" }),
      S.helios("Fabrikanten willen meer met data en AI, maar een productielijn vraagt zekerheid. Daarvoor ontwikkelde ik Helios: de brug tussen de PLC en de camera, met de kern in Rust. Deze animatie laat zien wat de software doet en waarom: een krat rijdt langs, de camera kijkt en de machine beslist.", { title: "AI die werkt op de productievloer", action: "live" }),
      S.campus("Een consultant werkt met veel partijen tegelijk. Voor de AI Datacampus brachten we gemeente, onderwijs en bedrijfsleven samen in één programmaplan. Ik maakte de presentatie, met een werkende demo die u zelf kunt openen.", { media: undefined, action: "live", link: { href: P + "/ai-datacampus.html#21", label: "Open de werkende demo" } }),
      S.ipma("Projectmatig werken leer ik in de minor en voor IPMA-D. Om de stof echt te beheersen bouwde ik een eigen leersite, met kaarten en oefenvragen per competentiegebied. Zo werk ik vaker: ontbreekt het juiste gereedschap, dan ontwerp ik het zelf. U kunt hem zelf proberen.", { title: "Projectmatig werken, IPMA-D", link: { href: "https://ipma-d.vercel.app/", label: "Open de IPMA-D leersite" } }),
      { route: "/about", target: "#certificaten", title: "Veilig en projectmatig", text: "Met VCA VOL ken ik de basis van veilig werken op locatie, en met IPMA-D bereid ik me voor op projectmatig werken zoals in uw projecten.", highlight: ["VCA VOL", "IPMA-D"] },
    ],
  },
  batenburg: {
    hidden: true,
    company: "Batenburg JB Systems",
    name: "Rondleiding voor Batenburg JB Systems",
    short: "Batenburg",
    color: "cyan",
    steps: [
      { route: "/", target: "#hero", title: "Welkom, Batenburg JB Systems", text: "Jullie leveren industriële automatisering voor machinebouw, offshore en procesindustrie. Dat is precies het vak waarin ik me als werktuigbouwkundige heb gespecialiseerd. Ik laat je zien wat ik al heb gedaan." },
      S.robotcel("Tijdens mijn stage ontwierp ik deze robotcel zelf in 3D, met een FANUC-robot op een stalen frame als fundering. Het model draait nu voor je, pak het gerust vast."),
      S.vanRennes("Bij Van Rennes Industrial Automation koppel ik een robot aan een PLC en diagnosticeerde ik een IoT-PLC van een containerbatterij. Werk dat dicht bij jullie dagelijkse praktijk ligt.", { title: "Robot en PLC in de praktijk" }),
      S.greencycl("Voor GreenCycl schreef ik de besturing van een toevoermachine in SFC en ladderlogica, van concept tot een getest proof of concept.", { title: "Een besturing van begin tot eind" }),
      S.helios("Mijn eigen software die een camera en machine learning aan een PLC koppelt. De kern is geschreven in Rust, voor snelheid en robuustheid. Beweeg over het logo om het in actie te zien.", { title: "Vision aan de PLC" }),
      { route: "/about", target: "#vaardigheden", title: "Gereedschap", text: "Siemens PLC's, Automation Studio, regeltechniek en Python, met een werktuigbouwkundige basis eronder.", highlight: ["Siemens PLC's", "Automation Studio", "Regeltechniek"] },
      { route: "/about", target: "#certificaten", title: "Klaar voor de installatie", text: "Met VCA VOL kan ik veilig meewerken bij inbedrijfstelling op locatie.", highlight: ["VCA VOL"] },
    ],
  },
  "valk-welding": {
    hidden: true,
    company: "Valk Welding",
    name: "Rondleiding voor Valk Welding",
    short: "Valk Welding",
    color: "orange",
    steps: [
      { route: "/", target: "#hero", title: "Welkom, Valk Welding", text: "Jullie maken robotlassen bereikbaar voor de metaalindustrie. Robotica, besturing en constructie zijn precies de onderdelen waar ik als werktuigbouwkundige mee werk." },
      S.robotcel("Tijdens mijn stage ontwierp ik deze robotcel zelf in 3D, met een FANUC-robot op een stalen frame als fundering. Het model draait nu voor je, pak het gerust vast."),
      S.vanRennes("Bij Van Rennes koppel ik een robot aan een PLC. Tijdens mijn stage werkte ik aan robotprogrammering en -simulatie, en 3D CAD voor de robotopstelling.", { title: "Robots in de praktijk", highlight: ["robot met een PLC", "robotprogrammering en -simulatie"] }),
      S.heftafel("Een heftafel met een gelast frame van S235 staal, ontworpen om in serie te maken: alleen het frame wordt gelast, de rest wordt gebout.", { title: "Ontwerpen om te lassen", media: HEFTAFEL_MORPH }),
      S.auto("Ook in mijn vrije tijd ontwerp ik in 3D. Het model draait nu voor je, pak het gerust vast."),
      { route: "/about", target: "#vaardigheden", title: "Gereedschap", text: "Inventor, 3D CAD, sterkteberekeningen, robotprogrammering en Siemens PLC's.", highlight: ["Robotprogrammering", "Sterkteberekeningen", "Autodesk Inventor"] },
    ],
  },
  "sbm-offshore": {
    hidden: true,
    company: "SBM Offshore",
    name: "Rondleiding voor SBM Offshore",
    short: "SBM Offshore",
    color: "blue",
    steps: [
      { route: "/", target: "#hero", title: "Welkom, SBM Offshore", text: "Jullie bouwen en beheren drijvende productie-installaties voor de offshore-energie. Grote, complexe systemen waarin werktuigbouwkunde en automatisering samenkomen. Daar wil ik aan bijdragen." },
      S.heftafel("Een constructie doorgerekend op mechanische belasting, met een veiligheidsfactor van 1,5 en volledig uitgetekend.", { title: "Constructie en sterkte", media: HEFTAFEL_MORPH }),
      S.vanRennes("Bij Van Rennes analyseerde ik data van het elektriciteitsnet en bracht ik de technische staat van een containerbatterij weer in beeld door een IoT-PLC te diagnosticeren.", { title: "Energie, data en diagnose", highlight: ["IoT-PLC", "Data-analyse", "containerbatterij"] }),
      S.greencycl("Bij GreenCycl ging het om meer dan techniek alleen: minder direct contact tussen operators en vervuild afval was net zo belangrijk.", { title: "Veiligheid in het ontwerp" }),
      S.campus("Grote projecten hebben veel stakeholders. In de minor schreven we een programmaplan volgens IPMA ICB4, met gemeente, onderwijs en bedrijfsleven aan tafel.", { title: "Projectmatig werken", media: undefined, highlight: ["IPMA ICB4"] }),
      { route: "/about", target: "#certificaten", title: "Veilig werken", text: "VCA VOL heb ik al. Daarnaast bereid ik me voor op IPMA-D.", highlight: ["VCA VOL"] },
    ],
  },
  "lely-godare": {
    hidden: true,
    company: "Lely GoDare",
    name: "Rondleiding voor Lely GoDare",
    short: "GoDare",
    color: "cyan",
    steps: [
      { route: "/", target: "#hero", title: "Welkom, meneer Koorn", text: "Fijn dat u kijkt. GoDare laat jongeren techniek zelf ontdekken, met workshops en coaches van Lely. Techniek die je ziet bewegen en zelf kunt proberen: zo leer ik zelf ook het liefst, en zo leg ik het graag uit. In een paar stappen laat ik u zien wat ik bedoel." },
      S.robotcel("Tijdens mijn stage bij Van Rennes ontwierp ik deze robotcel zelf in 3D: een FANUC-robot op een stalen frame als fundering. Het model draait nu voor u, pak het gerust vast. Een robot die u van alle kanten kunt bekijken maakt meer indruk dan een tekening.", { title: "Een echte robot, zelf ontworpen" }),
      { route: "/project", target: "#p-robotcel", title: "De robotcel in het echt", text: "En zo ziet hij er in het echt uit. Van Rennes deelde deze video van de werkende cel op LinkedIn.", media: ROBOTCEL_VIDEO },
      S.helios("Mijn eigen software die een camera en machine learning aan een PLC koppelt. Kijk naar de animatie: een krat rijdt langs, de camera kijkt en de machine beslist. Zo maak je iets ingewikkelds in een paar seconden zichtbaar.", { title: "Machine learning zichtbaar maken", action: "live" }),
      S.ipma("Voor het IPMA-D-examen bouwde ik een leersite voor mijn medestudenten: kaarten die terugkomen op het moment dat je ze bijna vergeet, oefenvragen en zichtbare voortgang. Leren werkt beter als je er zelf mee aan de slag gaat. Probeer hem gerust.", { title: "Leren interactief maken", link: { href: "https://ipma-d.vercel.app/", label: "Open de IPMA-D leersite" } }),
      S.greencycl("Een machine die een zwaar, vies handwerk overneemt. Van een idee op papier tot een werkend proof of concept met zuignappen, een V-mes en een lineaire actuator. Het 3D-model draait nu voor u, pak het gerust vast.", { title: "Van idee tot werkende machine", action: "open3d" }),
      S.heftafel("Ik maak en geef graag presentaties. Voor de heftafel bouwde ik er een met het 3D-model live in beeld, zodat u de constructie ziet draaien in plaats van erover te lezen.", { title: "Laten zien in plaats van vertellen", media: HEFTAFEL_MORPH, action: "live" }),
      S.campus("Voor de AI Datacampus maakte ik een interactieve presentatie met een werkende demo van het campusplatform. Open de demo hieronder en klik zelf rond.", { title: "Enthousiasmeren met een demo", media: undefined, action: "live", link: { href: P + "/ai-datacampus.html#21", label: "Open de werkende demo" } }),
    ],
  },
  huisman: {
    hidden: true,
    company: "Huisman",
    name: "Rondleiding voor Huisman",
    short: "Huisman",
    color: "blue",
    en: { name: "Tour for Huisman" },
    steps: [
      {
        route: "/", target: "#hero", title: "Welkom, Huisman",
        text: "Fijn dat u kijkt. Huisman ontwerpt en bouwt zwaar hijs- en offshorematerieel, van kranen en lieren tot pipelay- en boorinstallaties, en levert dat compleet op vanuit Schiedam. Daar komen constructie, aandrijving en besturing samen. Dat is precies de combinatie waarin ik mij als werktuigbouwkundige met automatisering heb gespecialiseerd.",
        en: { title: "Welcome, Huisman", text: "Thank you for taking a look. Huisman designs and builds heavy lifting and offshore equipment, from cranes and winches to pipelay and drilling systems, and delivers it complete from Schiedam. That is where structural design, drives and control systems come together. It is exactly the combination I specialised in as a mechanical engineer with a focus on automation. The site itself is in Dutch, so this tour guides you through it in English." },
      },
      S.heftafel("Een heftafel voor motorfietsen, met een gelast frame van S235-staal. Ik rekende hem door op mechanische belasting met een veiligheidsfactor van 1,5 en tekende hem volledig uit, klaar om in serie te maken. Ik was ook projectleider. Hieronder ziet u het 3D-model uit de eindpresentatie.", {
        media: HEFTAFEL_MORPH,
        en: {
          title: "Structure and strength",
          text: "A lift table for motorcycles with a welded frame of S235 steel. I calculated it for mechanical loading with a safety factor of 1.5 and produced the full set of drawings, ready for series production. I was also the project leader. Below you see the 3D model from the final presentation.",
          media: { ...HEFTAFEL_MORPH, label: "Clip from the final presentation: the 3D model in motion" },
          stats: [
            { value: 450, prefix: "> ", suffix: " kg", label: "load capacity" },
            { value: 650, label: "units in series" },
          ],
        },
      }),
      S.robotcel("Tijdens mijn stage bij Van Rennes ontwierp ik deze robotcel in 3D: een FANUC M-410iB/300 op een verhoogde voet, met een stalen frame en IPE-balken als fundering. Het model draait nu voor u, en u kunt het zelf ronddraaien.", {
        en: { title: "Designing a robot cell", text: "During my internship at Van Rennes I designed this robot cell in 3D: a FANUC M-410iB/300 on a raised base, with a steel frame and IPE beams as its foundation. The model is rotating for you now, and you can turn it yourself." },
      }),
      {
        route: "/project", target: "#p-robotcel", title: "De robotcel in het echt",
        text: "En zo ziet hij er in het echt uit. Van Rennes deelde deze video van de werkende cel op LinkedIn.",
        media: ROBOTCEL_VIDEO,
        en: { title: "The robot cell in real life", text: "And this is what it looks like in real life. Van Rennes shared this video of the working cell on LinkedIn.", media: { ...ROBOTCEL_VIDEO, label: "Video by Van Rennes on LinkedIn" } },
      },
      S.vanRennes("Na mijn stage ben ik bij Van Rennes blijven werken. Ik koppel er een robot aan een PLC, bouw calculatietools in VBA en Python en analyseerde data van het elektriciteitsnet. Ook diagnosticeerde ik een IoT-PLC, waardoor er weer zicht kwam op de technische staat van een containerbatterij.", {
        title: "Besturing en diagnose in de praktijk",
        en: { title: "Controls and diagnostics in practice", text: "After my internship I stayed on at Van Rennes. I integrate a robot with a PLC, build calculation tools in VBA and Python and analysed data from the electricity grid. I also diagnosed an IoT PLC, which made the technical condition of a container battery visible again." },
      }),
      {
        route: "/about", target: "#xp-tru-marine", title: "Handen aan maritieme techniek",
        text: "Bij Tru-Marine werkte ik als monteur aan scheepsturbo's: demonteren, reinigen, inspecteren en weer monteren. Zo leerde ik zwaar maritiem materieel ook van binnen kennen.",
        highlight: ["Tru-Marine · Rotterdam", "scheepsturbo’s"],
        en: { title: "Hands-on with marine equipment", text: "At Tru-Marine I worked as a mechanic on ship turbochargers: dismantling, cleaning, inspecting and reassembling them. That is how I got to know heavy marine equipment from the inside as well." },
      },
      S.greencycl("Voor GreenCycl ontwierpen we een machine die de toevoer naar een granulaatlijn automatiseert, met zuignappen, een V-mes en een lineaire actuator. Ik schreef de besturing in SFC en ladderlogica, tot een werkend proof of concept. Het 3D-model draait nu voor u.", {
        title: "Van idee tot werkende machine",
        action: "open3d",
        en: { title: "From idea to working machine", text: "For GreenCycl we designed a machine that automates the feed to a granulate line, with suction cups, a V-knife and a linear actuator. I wrote the control logic in SFC and ladder logic, up to a working proof of concept. The 3D model is rotating for you now.", stats: [{ text: "From 2 operators to 1" }] },
      }),
      {
        route: "/about", target: "#certificaten", title: "Veilig werken op locatie",
        text: "Met VCA VOL ken ik de basis van veilig werken op locatie. Daarnaast bereid ik me voor op IPMA-D, voor projectmatig werken in grote projecten.",
        highlight: ["VCA VOL", "IPMA-D"],
        en: { title: "Working safely on site", text: "With VCA VOL, the Dutch safety certificate for working on site, I know the basics of working safely on location. I am also preparing for IPMA-D, for working in large projects. And I hold the Cambridge First Certificate in English." },
      },
    ],
  },
};

// oude link blijft werken
TOURS.lely = TOURS["lely-godare"];
