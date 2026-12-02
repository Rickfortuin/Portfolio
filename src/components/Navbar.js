import React, { useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { NavLink, Link } from "react-router-dom";

const items = [
  ["/", "Home"],
  ["/about", "Over mij"],
  ["/project", "Projecten"],
  ["/resume", "Cv"],
];

function NavBar() {
  const [expand, updateExpanded] = useState(false);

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
            {items.map(([to, label]) => (
              <Nav.Item key={to}>
                <Nav.Link as={NavLink} to={to} end className="navlink" onClick={() => updateExpanded(false)}>
                  {label}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}

export default NavBar;
