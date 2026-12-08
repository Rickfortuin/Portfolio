import Mech2 from "../Assets/Projects/Mech2.png";
import ProjectMechatronica from "../Assets/Projects/ProjectMechatronica.png";
import RCauto from "../Assets/Projects/RCauto.png";
import heftafel from "../Assets/Projects/Heftafel.png";
import Simrig from "../Assets/Projects/Simrig.png";
import greencycl from "../Assets/Projects/GreenCycl.jpg";
import aiDatacampus from "../Assets/Projects/AIDatacampus.jpg";
import ipmaD from "../Assets/Projects/IpmaD.jpg";
import robotcel from "../Assets/Projects/Robotcel.jpg";
import posterGreencycl from "../Assets/Poster_GreenCycl.pdf";
import Eindrapport from "../Assets/Eindrapport.pdf";
import TekeningenHeftafel from "../Assets/HeftafelTekeningen.pdf";
import Ontwerprapport from "../Assets/Ontwerprapport-5.pdf";
import tekenpakket from "../Assets/TekenPakket-3.pdf";
import projectMechatronica from "../Assets/Project Mechatronica Eindrapport-1.pdf";
import greencyclRapport from "../Assets/Ontwerprapport_GreenCycl.pdf";

// Link-soorten: code, verslag, tekeningen, film, presentatie, website
export const recent = [
  {
    id: "p-helios",
    en: { tagline: "From camera image to decision on the production line", year: "Year 4", kind: "Own product", text: "Machine learning is developing at lightning speed. More knowledge is available than ever, but there are still few systems that work truly deterministically, and that is exactly what a production line demands. To fill that gap I developed my own software: Helios. It forms the bridge between the PLC and the camera, using the latest developments in machine learning. The core is written in Rust, for speed and robustness." },
    featured: true,
    hover: "helios",
    title: "Project Helios (Cernis)",
    logoText: "Helios",
    tagline: "Van camerabeeld naar beslissing aan de productielijn",
    year: "Jaar 4",
    kind: "Eigen product",
    logo: process.env.PUBLIC_URL + "/helios/helios-logo.svg",
    text:
      "Machine learning ontwikkelt zich razendsnel. Er is meer kennis beschikbaar dan ooit, maar nog weinig systemen die echt deterministisch werken, en dat is precies wat een productielijn vraagt. Voor dat gat heb ik zelf software ontwikkeld: Helios. Het vormt de brug tussen de PLC en de camera, met de nieuwste ontwikkelingen in machine learning. De kern is geschreven in Rust, voor snelheid en robuustheid.",
    links: [{ type: "website", href: "https://cernis-omega.vercel.app" }],
  },
  {
    id: "p-ai-datacampus",
    en: { title: "Programme plan AI Datacampus Rotterdam", year: "Year 4", kind: "Minor", text: "How do you turn a quiet part of Rotterdam-Zuid into a place where education and businesses work together on AI every day? With my team I wrote a programme plan for it, following IPMA ICB4, with the municipality, education and industry at the table. I made the presentation: interactive, with a working demo of the campus platform." },
    title: "Programmaplan AI Datacampus Rotterdam",
    year: "Jaar 4",
    kind: "Minor",
    img: aiDatacampus,
    hover: { iframe: process.env.PUBLIC_URL + "/ai-datacampus.html?embed=1#1" },
    text:
      "Hoe maak je van een stil stuk Rotterdam-Zuid een plek waar onderwijs en bedrijven elke dag samen aan AI werken? Met mijn team schreef ik er een programmaplan voor, volgens IPMA ICB4, met gemeente, onderwijs en bedrijfsleven aan tafel. Ik maakte de presentatie: interactief, met een werkende demo van het campusplatform.",
    links: [{ type: "presentatie", href: process.env.PUBLIC_URL + "/ai-datacampus.html" }],
  },
  {
    id: "p-ipma-d",
    en: { title: "IPMA-D study site", year: "Year 4", kind: "Own project", text: "For the IPMA-D exam I built a study site for my fellow students and myself. My summary became 370 concepts as cards with spaced repetition: what I know well comes back later, what I get wrong comes back today. Plus 181 practice questions and a mock exam, with progress per competence area: Practice, People and Perspective." },
    title: "IPMA-D leersite",
    year: "Jaar 4",
    kind: "Eigen project",
    img: ipmaD,
    text:
      "Voor het IPMA-D-examen bouwde ik een leersite voor mijn medestudenten en mezelf. Mijn samenvatting werd 370 begrippen als kaarten met spaced repetition: wat ik goed heb komt later terug, wat ik fout heb vandaag nog een keer. Daarnaast 181 oefenvragen en een proeftoets, met voortgang per competentiegebied: Practice, People en Perspective.",
    links: [{ type: "website", href: "https://ipma-d.vercel.app/" }],
  },
  {
    id: "p-robotcel",
    en: { title: "Robot cell at Van Rennes", tagline: "A robot, a frame, a conveyor belt", year: "Year 3", kind: "Internship", text: "During my internship at Van Rennes Industrial Automation I designed this robot cell myself in 3D: a FANUC M-410iB/300 on a raised base, with a steel frame and IPE beams on concrete slabs as its foundation. I also programmed and simulated robots. After my internship I stayed on, and I continue working on integrating a robot with a PLC." },
    title: "Robotcel bij Van Rennes",
    tagline: "Een robot, een frame, een transportband",
    year: "Jaar 3",
    kind: "Stage",
    featured: true,
    img: robotcel,
    text:
      "Tijdens mijn stage bij Van Rennes Industrial Automation ontwierp ik deze robotcel zelf in 3D: een FANUC M-410iB/300 op een verhoogde voet, met een stalen frame en IPE-balken op stelconplaten als fundering. Daarnaast programmeerde en simuleerde ik robots. Na mijn stage ben ik er gebleven en werk ik verder aan de integratie van een robot met een PLC.",
    links: [{ type: "linkedin", href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7498639527956226048/" }],
    model: process.env.PUBLIC_URL + "/models/robotcel.glb",
    orbit: "-45deg 62deg auto",
    hover: "model",
    zoom: "90%",
  },
  {
    id: "p-greencycl",
    en: { year: "Year 3", kind: "School project", text: "At GreenCycl, operators still placed medical plastic waste on the conveyor belt by hand. We designed a machine that takes this over: side arms with suction cups hold the box open, a V-knife cuts through the strapping bands and a linear actuator pushes the material into the line. I wrote the control logic in SFC and ladder logic. The proof of concept showed that it can be done with one operator instead of two, with much less direct contact with contaminated waste." },
    title: "GreenCycl",
    year: "Jaar 3",
    kind: "Schoolproject",
    img: greencycl,
    text:
      "Bij GreenCycl zetten operators medisch kunststofafval nog met de hand op de transportband. Wij ontwierpen een machine die dat overneemt: zijarmen met zuignappen houden de doos open, een V-mes snijdt de omsnoeringsbanden door en een lineaire actuator duwt het materiaal de lijn in. Ik schreef de besturing in SFC en ladderlogica. Het proof of concept liet zien dat het met één operator kan in plaats van twee, met veel minder direct contact met vervuild afval.",
    links: [
      { type: "verslag", href: greencyclRapport },
      { type: "poster", href: posterGreencycl },
    ],
    model: process.env.PUBLIC_URL + "/models/greencycl.glb",
    hover: "model",
    zoom: "100%",
    orbit: "140deg 70deg auto",
  },
  {
    id: "p-auto",
    en: { title: "Remote-controlled car", year: "Year 2", kind: "Own project", text: "Mario Kart, but for real. That was the idea behind this car: you drive it with your smartphone via an ESP32, and it comes with a working pit system. The bodywork is modelled on the BMW M Hybrid V8. Rotate it yourself in 3D below." },
    title: "Afstandbestuurbare auto",
    year: "Jaar 2",
    kind: "Eigen project",
    img: RCauto,
    text:
      "Mario Kart, maar dan echt. Dat was het idee achter deze auto: je bestuurt hem met je smartphone via een ESP32, en er hoort een werkend pitsysteem bij. De carrosserie is gemodelleerd naar de BMW M Hybrid V8. Draai hem hieronder zelf rond in 3D.",
    model: process.env.PUBLIC_URL + "/models/bmw-v8-hybrid.glb",
    hover: "model",
    links: [],
  },
];

export const older = [
  {
    id: "p-simrig",
    en: { year: "Year 2", kind: "Own project", text: "A website where you put together your own racing simulator. I built the configurator entirely myself, with React.js and Node.js." },
    title: "Simrig",
    year: "Jaar 2",
    kind: "Eigen project",
    img: Simrig,
    text:
      "Een website waarop je je eigen racesimulator samenstelt. De configurator bouwde ik helemaal zelf, met React.js en Node.js.",
    links: [
      { type: "code", href: "https://github.com/Rickfortuin/Simrig" },
      { type: "website", href: "https://simrig.vercel.app/" },
    ],
  },
  {
    id: "p-sorteermachine",
    en: { title: "Project Mechatronics and Structural Design", year: "Year 2", kind: "School project", text: "A machine that sorts cutting pots by size, with a tricky requirement: the pneumatic cylinder could not be loaded radially and could not derive its position from time or steps. We solved it with a Raspberry Pico and MicroPython." },
    title: "Project Mechatronica en Constructief Ontwerpen",
    year: "Jaar 2",
    kind: "Schoolproject",
    img: Mech2,
    text:
      "Een machine die stekpotten op grootte sorteert, met een lastige eis: de luchtcilinder mocht niet radiaal belast worden en zijn positie niet uit tijd of stappen halen. We losten het op met een Raspberry Pico en MicroPython.",
    links: [
      { type: "code", href: "https://github.com/Rickfortuin/Project-Mechatronica-en-Construcite" },
      { type: "verslag", href: Ontwerprapport },
      { type: "tekeningen", href: tekenpakket },
    ],
  },
  {
    id: "p-heftafel",
    en: { title: "Project Structural Design and Maintenance", year: "Year 1", kind: "School project", text: "My first real project, and straight away as project leader. We designed a lift table for motorcycles, calculated it for mechanical loading and produced the full set of drawings. The group finished with an 8." },
    title: "Project Constructief Ontwerpen en Maintenance",
    year: "Jaar 1",
    kind: "Schoolproject",
    img: heftafel,
    text:
      "Mijn eerste echte project, en meteen als projectleider. We ontwierpen een heftafel voor motorfietsen, rekenden hem door op mechanische belasting en tekenden hem volledig uit. De groep sloot af met een 8.",
    links: [
      { type: "verslag", href: Eindrapport },
      { type: "tekeningen", href: TekeningenHeftafel },
      { type: "presentatie", href: process.env.PUBLIC_URL + "/heftafel/index.html" },
    ],
    model: process.env.PUBLIC_URL + "/models/heftafel.glb",
    hover: "model",
    zoom: "72%",
  },
  {
    id: "p-zonnepaneel",
    en: { title: "Project Mechatronics", year: "Year 1", kind: "School project", text: "My very first machine: a device that cleans a solar panel, without water and without anyone having to step in. Programmed in Python on a Metro M0." },
    title: "Project Mechatronica",
    year: "Jaar 1",
    kind: "Schoolproject",
    img: ProjectMechatronica,
    text:
      "Mijn allereerste machine: een apparaat dat een zonnepaneel schoonmaakt, zonder water en zonder dat er iemand aan te pas komt. Geprogrammeerd in Python op een Metro M0.",
    links: [{ type: "verslag", href: projectMechatronica }],
  },
];
