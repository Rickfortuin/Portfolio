import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {year} Rick Fortuin</span>
        <span>Spijkenisse · rick.j.fortuin@gmail.com</span>
      </div>
    </footer>
  );
}

export default Footer;
