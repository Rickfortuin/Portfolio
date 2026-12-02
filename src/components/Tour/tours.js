// Elke stap: pagina (route), element (CSS-selector), titel en tekst.
export const TOURS = {
  algemeen: {
    name: "Algemene rondleiding",
    short: "Algemeen",
    blurb: "Wie ik ben, wat ik doe en wat ik zoek.",
    color: "blue",
    steps: [
      {
        route: "/",
        target: "#hero",
        title: "Welkom",
        text: "Ik ben Rick, vierdejaars student werktuigbouwkunde met als specialisatie industriële automatisering. Van februari tot en met juli 2027 zoek ik een afstudeerstage.",
      },
      {
        route: "/",
        target: "#facts",
        title: "In het kort",
        text: "Opleiding, specialisatie, werk, minor en certificaten op een rij.",
      },
      {
        route: "/",
        target: "#recent",
        title: "Recente projecten",
        text: "Mijn drie nieuwste projecten: een programmaplan uit de minor, een toevoermachine voor GreenCycl en een eigen project.",
      },
      {
        route: "/about",
        target: "#werkervaring",
        title: "Werkervaring",
        text: "Bij Van Rennes Industrial Automation liep ik stage en werk ik nu parttime.",
      },
      {
        route: "/about",
        target: "#vaardigheden",
        title: "Vaardigheden",
        text: "Van CAD en sterkteberekeningen tot PLC's, Python en projectmatig werken.",
      },
      {
        route: "/resume",
        target: "#cv",
        title: "Mijn cv",
        text: "Hier kun je mijn cv bekijken en als pdf downloaden.",
      },
      {
        route: "/",
        target: "#contact",
        title: "Contact",
        text: "Een afstudeeropdracht, vraag of idee? Je kunt me hier bereiken.",
      },
    ],
  },
  technisch: {
    name: "Technische rondleiding",
    short: "Technisch",
    blurb: "Machines, besturingen, constructies en code.",
    color: "cyan",
    steps: [
      {
        route: "/project",
        target: "#p-greencycl",
        title: "GreenCycl: van concept tot besturing",
        text: "Een machine die de toevoer naar een granulaatlijn automatiseert, met zijarmen met zuignappen, een V-mes en een lineaire actuator. Ik programmeerde de besturing in SFC en ladderlogica.",
      },
      {
        route: "/about",
        target: "#werkervaring",
        title: "Robot, PLC en data in de praktijk",
        text: "Bij Van Rennes koppel ik een robot aan een PLC, bouw ik calculatietools in VBA en Python, analyseerde ik data van het elektriciteitsnet en diagnosticeerde ik een IoT-PLC van een containerbatterij.",
      },
      {
        route: "/project",
        target: "#p-auto",
        title: "ESP32 en 3D-ontwerp",
        text: "Een auto die je met je smartphone bestuurt via een ESP32. Klik op ‘Bekijk in 3D’ om het model zelf te draaien.",
      },
      {
        route: "/project",
        target: "#p-aandrijfsystemen",
        title: "PLC en robotprogrammering",
        text: "Besturingen en aansluitschema's toegepast op één systeem: het automatiseren van een basculebrug.",
      },
      {
        route: "/project",
        target: "#p-sorteermachine",
        title: "Mechatronica",
        text: "Een sorteermachine op een Raspberry Pico met MicroPython, met ontwerprapport en tekenpakket.",
      },
      {
        route: "/project",
        target: "#p-heftafel",
        title: "Constructie en sterkte",
        text: "Een heftafel voor motorfietsen, doorgerekend op mechanische belasting en volledig uitgetekend.",
      },
      {
        route: "/about",
        target: "#vaardigheden",
        title: "Gereedschap",
        text: "Inventor, FEM, Siemens PLC's, MATLAB, Python en PyTorch: de tools waarmee ik dit werk doe.",
      },
    ],
  },
  professioneel: {
    name: "Professionele ontwikkeling",
    short: "Professioneel",
    blurb: "Leiding geven, samenwerken en presenteren.",
    color: "orange",
    steps: [
      {
        route: "/project",
        target: "#p-heftafel",
        title: "Eerste keer projectleider",
        text: "In jaar 1 was ik projectleider van dit project en leidde ik de groep naar een 8.",
      },
      {
        route: "/about",
        target: "#werkervaring",
        title: "Van stagiair naar medewerker",
        text: "Na mijn stage bij Van Rennes ben ik er parttime blijven werken, nu ook met data-analyse en diagnose van installaties.",
      },
      {
        route: "/project",
        target: "#p-ai-datacampus",
        title: "Projectmatig werken",
        text: "In de minor Programma- en projectmanagement schreven we een programmaplan volgens IPMA ICB4, met gemeente, onderwijs en bedrijfsleven als stakeholders.",
      },
      {
        route: "/project",
        target: "#p-ai-datacampus .pcard-links",
        title: "Presenteren",
        text: "Ik maak en geef graag presentaties. Voor dit plan maakte ik een interactieve presentatie met een werkende demo. Open hem via ‘Presentatie’.",
      },
      {
        route: "/about",
        target: "#certificaten",
        title: "Certificaten",
        text: "VCA VOL, Cambridge First Certificate in English en IPMA-D, waar ik me nu op voorbereid.",
      },
      {
        route: "/",
        target: "#contact",
        title: "De volgende stap",
        text: "Van februari tot en met juli 2027 wil ik dit verder brengen in een afstudeerstage. Neem gerust contact op.",
      },
    ],
  },
};
