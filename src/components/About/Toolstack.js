import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
  SiAutodesk,
  SiVercel,
  SiMicrosoftoffice,
  SiSiemens,
  SiPytorch,
} from "react-icons/si";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <SiMicrosoftoffice/>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiVisualstudiocode />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiVercel />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Autodesk Inventor">
        <SiAutodesk />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Siemens PLC's">
        <SiSiemens />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="PyTorch (machine learning)">
        <SiPytorch />
      </Col>
    </Row>
  );
}

export default Toolstack;
