import React, { useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { NavLink, Link } from "react-router-dom";
import { useLang } from "../i18n";

const items = [
  ["/", "Home", "Home"],
  ["/about", "Over mij", "About"],
  ["/project", "Projecten", "Projects"],
  ["/resume", "Cv", "CV"],
];

// taalknop naast Cv
export function LangSwitch({ className = "" }) {
  const { lang, setLang } = useLang();
  return (
    <span className={"lang-switch " + className} role="group" aria-label={lang === "en" ? "Language" : "Taal"}>
      {["nl", "en"].map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)} title={l === "nl" ? "Nederlands" : "English"}>
          {l.toUpperCase()}
        </button>
      ))}
    </span>
  );
}

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const { lang } = useLang();

  return (
    <Navbar expanded={expand} fixed="top" expand="md" className="topbar">
      <div className="wrap topbar-inner">
        <Link to="/" className="brand" onClick={() => updateExpanded(false)}>
          Rick Fortuin
        </Link>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          className="menu-toggle"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          Menu
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            {items.map(([to, nl, en]) => (
              <Nav.Item key={to}>
                <Nav.Link as={NavLink} to={to} end className="navlink" onClick={() => updateExpanded(false)}>
                  {lang === "en" ? en : nl}
                </Nav.Link>
              </Nav.Item>
            ))}
            <Nav.Item className="nav-lang">
              <LangSwitch />
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}

export default NavBar;
