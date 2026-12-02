import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              IK ZAL MEZELF EVEN <span className="purple"> VOORSTELLEN</span> 
            </h1>
            <p className="home-about-body">
              Mijn liefde voor werktuigbouwkunde begon toen ik al als klein kind keek naar de Formule 1 🏎️ en de 24 uur van Le Mans .
              Sindsdien ben ik gefascineerd door de techniek achter de machines en voertuigen die we dagelijks gebruiken.⚙️🔧
              <br />
              <br />
              Inmiddels zit ik in het vierde jaar van de hbo-opleiding Werktuigbouwkunde aan de Hogeschool Rotterdam, met als specialisatie
              <i>
                <b className="purple"> industriële automatisering.</b>
              </i>{" "}
              Ik combineer een werktuigbouwkundige basis met praktijkervaring in
              <i>
                <b className="purple"> robotica, PLC-besturing en data-analyse.</b>
              </i>
              <br />
              <br />
              Bij <b className="purple">Van Rennes Industrial Automation</b> liep ik stage en werk ik nu parttime. Daar koppel ik een robot aan een PLC, bouw ik calculatietools in VBA en Python en gebruik ik data-analyse om technische systemen inzichtelijk te maken.
              <br />
              <br />
              Daarnaast volg ik de minor <b className="purple">Programma- en projectmanagement</b> (IPMA-D) en maak en geef ik graag presentaties. In mijn vrije tijd verdiep ik me in
              <i>
                <b className="purple"> machine learning en kunstmatige intelligentie.</b>
              </i>
              <br />
              <br />
              Van <b className="purple">februari tot en met juli 2027</b> zoek ik een afstudeerstage.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>Vind me </h1>
            <p>
              Voel je vrij mij <span className="purple">te benaderen</span>
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Rickfortuin"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/rick-fortuin-abb1632a7/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:rick.j.fortuin@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiOutlineMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
