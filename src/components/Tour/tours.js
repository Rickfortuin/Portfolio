// Rondleidingen. Elke stap: pagina (route), element (target), titel en tekst.
// Optioneel per stap:
//   action: "open3d"                      opent het 3D-model in de kaart
//   highlight: ["woorden"]                laat woorden in het element oplichten
//   stats: [{ value, prefix, suffix, label }]  cijfers die optellen in de uitleg
//   media: { src, label }                 laat een stuk presentatie of demo zien in de uitleg
// Rondleidingen met hidden: true staan niet in het keuzemenu, maar zijn te openen via ?tour=naam

const P = process.env.PUBLIC_URL || "";
const HEFTAFEL_MORPH = { src: P + "/heftafel/index.html?embed=1&start=5&auto=1", label: "Fragment uit de eindpresentatie: de morph-overgangen in 3D" };
const CAMPUS_DEMO = { src: P + "/ai-datacampus.html#21", label: "Werkende demo van het campusplatform" };

const S = {
  greencycl: (text, extra = {}) => ({
    route: "/project",
    target: "#p-greencycl",
    title: "GreenCycl: van concept tot besturing",
    text,
    highlight: ["SFC en ladderlogica", "één operator"],
    stats: [{ value: 1, label: "operator in plaats van 2" }],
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
      { route: "/", target: "#recent", title: "Recente projecten", text: "Mijn drie nieuwste projecten: een programmaplan uit de minor, een toevoermachine voor GreenCycl en een eigen project." },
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
      S.vanRennes("Bij Van Rennes koppel ik een robot aan een PLC, bouw ik calculatietools in VBA en Python, analyseerde ik data van het elektriciteitsnet en diagnosticeerde ik een IoT-PLC van een containerbatterij."),
      { route: "/project", target: "#p-helios", title: "Helios: machine learning aan de PLC", text: "Mijn eigen software: de brug tussen de PLC en de camera, met de nieuwste ontwikkelingen in machine learning. De kern is geschreven in Rust, voor snelheid en robuustheid.", highlight: ["de brug tussen de PLC en de camera", "Rust, voor snelheid en robuustheid"] },
      S.auto("Een auto die je met je smartphone bestuurt via een ESP32. Het 3D-model draait nu voor je. Pak het vast om het zelf te draaien."),
      { route: "/project", target: "#p-aandrijfsystemen", title: "PLC en robotprogrammering", text: "Besturingen en aansluitschema's toegepast op één systeem: het automatiseren van een basculebrug.", highlight: ["PLC-besturing"] },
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
      { route: "/", target: "#hero", title: "Welkom, Haskoning", text: "Fijn dat je kijkt. Op de Mechanical Engineering Student Day raakte ik enthousiast over jullie Industry-tak, en vooral over het werken als consultant dicht bij de klant. In een paar stappen laat ik zien waarom ik daar goed zou passen." },
      S.greencycl("Voor GreenCycl automatiseerden we de toevoer van een recyclinglijn: van probleemanalyse en conceptkeuze tot een werkend proof of concept. Precies het traject van idee tot productie waarin Haskoning fabrikanten begeleidt.", { title: "Een productielijn slimmer maken" }),
      S.vanRennes("Bij Van Rennes werk ik aan echte installaties: een robot koppelen aan een PLC, data van het elektriciteitsnet analyseren en een IoT-PLC diagnosticeren. Automatisering en data, de bouwstenen van digitale productie.", { title: "Automatisering en data in de praktijk" }),
      S.campus("Als consultant werk je met veel partijen tegelijk. Voor de AI Datacampus brachten we gemeente, onderwijs en bedrijfsleven samen in één programmaplan, en ik maakte de presentatie met een werkende demo."),
      S.heftafel("Een ontwerp voor een klant, doorgerekend en uitgewerkt tot een product dat in serie te maken is. En ja, ook gepresenteerd, met het 3D-model live in beeld.", { title: "Ontwerpen voor een klant", media: HEFTAFEL_MORPH }),
      { route: "/about", target: "#certificaten", title: "Veilig en projectmatig", text: "Met VCA VOL ken ik de basis van veilig werken op locatie, en met IPMA-D bereid ik me voor op projectmatig werken zoals in jullie projecten.", highlight: ["VCA VOL", "IPMA-D"] },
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
      S.vanRennes("Bij Van Rennes Industrial Automation koppel ik een robot aan een PLC en diagnosticeerde ik een IoT-PLC van een containerbatterij. Werk dat dicht bij jullie dagelijkse praktijk ligt.", { title: "Robot en PLC in de praktijk" }),
      S.greencycl("Voor GreenCycl schreef ik de besturing van een toevoermachine in SFC en ladderlogica, van concept tot een getest proof of concept.", { title: "Een besturing van begin tot eind" }),
      { route: "/project", target: "#p-aandrijfsystemen", title: "Besturingen en aansluitschema's", text: "Robotprogrammering, aansluitschema's en PLC-besturing samengebracht in één systeem: een basculebrug die veilig open en dicht gaat.", highlight: ["PLC-besturing", "aansluitschema's"] },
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
      S.vanRennes("Bij Van Rennes koppel ik een robot aan een PLC. Tijdens mijn stage werkte ik aan robotprogrammering en -simulatie, en 3D CAD voor de robotopstelling.", { title: "Robots in de praktijk", highlight: ["robot met een PLC", "robotprogrammering en -simulatie"] }),
      { route: "/project", target: "#p-aandrijfsystemen", title: "Robotprogrammering", text: "In dit vak programmeerde ik robots en PLC's en bracht ik ze samen in één systeem: een basculebrug.", highlight: ["robotprogrammering"] },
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
  lely: {
    hidden: true,
    company: "Lely",
    name: "Rondleiding voor Lely",
    short: "Lely",
    color: "cyan",
    steps: [
      { route: "/", target: "#hero", title: "Welkom, Lely", text: "Lely combineert robotisering en engineering om boeren verder te helpen. Robots, besturingen en slimme machines zijn ook wat mij als werktuigbouwkundige drijft." },
      S.auto("Mijn eigen robotje: een auto die je met je smartphone bestuurt via een ESP32. Het 3D-model draait nu voor je.", { title: "Robotica als hobby" }),
      S.vanRennes("Bij Van Rennes koppel ik een robot aan een PLC en werk ik met data uit echte installaties.", { title: "Robot en PLC in de praktijk" }),
      S.greencycl("Een machine die een handmatige, zware taak overneemt. Van concept tot een werkend proof of concept, met de besturing in SFC en ladderlogica.", { title: "Handwerk automatiseren" }),
      { route: "/project", target: "#p-sorteermachine", title: "Mechatronica", text: "Een sorteermachine die stekpotten op grootte sorteert, aangestuurd door een Raspberry Pico met MicroPython.", highlight: ["Raspberry Pico en MicroPython"] },
      S.campus("Techniek uitleggen zodat anderen er enthousiast van worden, dat vind ik leuk. Voor de AI Datacampus maakte ik een interactieve presentatie met een werkende demo.", { title: "Techniek laten zien" }),
    ],
  },
};
