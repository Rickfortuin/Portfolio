import Mech2 from "../Assets/Projects/Mech2.png";
import ProjectMechatronica from "../Assets/Projects/ProjectMechatronica.png";
import RCauto from "../Assets/Projects/RCauto.png";
import heftafel from "../Assets/Projects/Heftafel.png";
import Simrig from "../Assets/Projects/Simrig.png";
import abs from "../Assets/Projects/ABS.png";
import greencycl from "../Assets/Projects/GreenCycl.jpg";
import aiDatacampus from "../Assets/Projects/AIDatacampus.jpg";
import Eindrapport from "../Assets/Eindrapport.pdf";
import TekeningenHeftafel from "../Assets/HeftafelTekeningen.pdf";
import Ontwerprapport from "../Assets/Ontwerprapport-5.pdf";
import tekenpakket from "../Assets/TekenPakket-3.pdf";
import projectMechatronica from "../Assets/Project Mechatronica Eindrapport-1.pdf";
import greencyclRapport from "../Assets/Ontwerprapport_GreenCycl.pdf";

// Link-soorten: code, verslag, tekeningen, film, presentatie, website
export const recent = [
  {
    id: "p-ai-datacampus",
    title: "Programmaplan AI Datacampus Rotterdam",
    year: "Jaar 4",
    kind: "Minor",
    img: aiDatacampus,
    text:
      "Programmaplan voor een AI Datacampus in de Stadiondriehoek, opgesteld volgens IPMA ICB4. Gemeente, onderwijs en bedrijfsleven werden daarin samengebracht. Ik maakte er een interactieve presentatie voor, met een werkende demo van het campusplatform.",
    links: [{ type: "presentatie", href: process.env.PUBLIC_URL + "/ai-datacampus.html" }],
  },
  {
    id: "p-greencycl",
    title: "GreenCycl",
    year: "Jaar 3",
    kind: "Schoolproject",
    img: greencycl,
    text:
      "GreenCycl recyclet medisch polypropyleen tot granulaat. Wij ontwierpen een machine die de handmatige toevoer naar de transportband automatiseert, met zijarmen met zuignappen, een V-mes voor de omsnoeringsbanden en een lineaire actuator, aangestuurd met SFC en ladderlogica. Ik was verantwoordelijk voor de programmering en besturing. Het proof of concept liet zien dat de toevoer met één in plaats van twee operators kan.",
    links: [{ type: "verslag", href: greencyclRapport }],
  },
  {
    id: "p-auto",
    title: "Afstandbestuurbare auto",
    year: "Jaar 2",
    kind: "Eigen project",
    img: RCauto,
    text:
      "Een auto die je met je smartphone bestuurt, aangestuurd door een ESP32, met een carrosserie naar de BMW M Hybrid V8. Het idee: Mario Kart naar de echte wereld brengen, inclusief een werkend pitsysteem.",
    model: process.env.PUBLIC_URL + "/models/bmw-v8-hybrid.glb",
    links: [],
  },
];

export const older = [
  {
    id: "p-simrig",
    title: "Simrig",
    year: "Jaar 2",
    kind: "Eigen project",
    img: Simrig,
    text:
      "Zelf ontwikkelde website met een configurator voor racesimulators, gebouwd met React.js en Node.js.",
    links: [
      { type: "code", href: "https://github.com/Rickfortuin/Simrig" },
      { type: "website", href: "https://simrig.vercel.app/" },
    ],
  },
  {
    id: "p-aandrijfsystemen",
    title: "Aandrijfsystemen (besturingen en samenhang)",
    year: "Jaar 2",
    kind: "Schoolproject",
    img: abs,
    text:
      "Robotprogrammering, aansluitschema's en PLC-besturingen, toegepast in één geïntegreerd systeem: het berekenen en automatiseren van een basculebrug.",
    links: [{ type: "film", href: "https://youtu.be/FXvLa_f0A_g" }],
  },
  {
    id: "p-sorteermachine",
    title: "Project Mechatronica en Constructief Ontwerpen",
    year: "Jaar 2",
    kind: "Schoolproject",
    img: Mech2,
    text:
      "Prototype van een sorteermachine die stekpotten op grootte sorteert. De luchtcilinder mocht niet radiaal belast worden en de positie niet op tijd of stappen bepalen. Aangestuurd door een Raspberry Pico met MicroPython.",
    links: [
      { type: "code", href: "https://github.com/Rickfortuin/Project-Mechatronica-en-Construcite" },
      { type: "verslag", href: Ontwerprapport },
      { type: "tekeningen", href: tekenpakket },
    ],
  },
  {
    id: "p-heftafel",
    title: "Project Constructief Ontwerpen en Maintenance",
    year: "Jaar 1",
    kind: "Schoolproject",
    img: heftafel,
    text:
      "Een heftafel voor motorfietsen voor een fictieve klant, inclusief berekeningen op mechanische belasting. Ik was projectleider en leidde de groep naar een 8.",
    links: [
      { type: "verslag", href: Eindrapport },
      { type: "tekeningen", href: TekeningenHeftafel },
    ],
  },
  {
    id: "p-zonnepaneel",
    title: "Project Mechatronica",
    year: "Jaar 1",
    kind: "Schoolproject",
    img: ProjectMechatronica,
    text:
      "De eerste machinebouw van de opleiding: een machine die een zonnepaneel reinigt zonder vloeistof of handwerk. Geprogrammeerd in Python op een Metro M0.",
    links: [{ type: "verslag", href: projectMechatronica }],
  },
];
