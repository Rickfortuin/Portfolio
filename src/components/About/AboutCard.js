import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hallo, ik ben  <span className="purple">Rick Fortuin </span>
            uit <span className="purple"> Spijkenisse, Nederland.</span>
            <br />
            Ik zit in het vierde jaar van de hbo-opleiding Werktuigbouwkunde aan de Hogeschool Rotterdam, met als specialisatie industriële automatisering.
            <br />
            <br />
            In mijn vrije tijd leer ik graag nieuwe vaardigheden, zowel binnen als buiten de engineering, en werk ik aan projecten die ik interessant vind.
            <br />
            <br />
            Los van mijn studie doe/volg ik:
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Machine learning en kunstmatige intelligentie
            </li>
            <li className="about-activity">
              <ImPointRight /> Waterpolo
            </li>
            <li className="about-activity">
              <ImPointRight /> Bolderen
            </li>
            <li className="about-activity">
              <ImPointRight /> Motorsport (Formule 1, Le Mans, simracing)
            </li>
          </ul>

          <p style={{ color: "rgba(9,134,57,255)" }}>
            "Begin met wat interessant is, dan leer je vanzelf nieuwe dingen."{" "}
          </p>
          <footer className="blockquote-footer">Rick</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
