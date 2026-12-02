import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Student werktuigbouwkunde",
          "Industriële automatisering",
          "Robotica & PLC-besturing",
          "Data-analyse",
          "Projectmatig werken",
          "Presentaties maken en geven",
          "Aanpakker",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
