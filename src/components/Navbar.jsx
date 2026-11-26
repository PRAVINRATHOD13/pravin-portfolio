
import React, { useState } from "react";

function Navbar() {
  const [activeLink, setActiveLink] = useState("home");

  const handleLinkClick = (link) => {
    setActiveLink(link);

    const menu = document.getElementById("navbarMenu");

    if (menu?.classList.contains("show")) {
      menu.classList.remove("show");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container">

        {/* Logo */}
        <a
          className="navbar-brand"
          href="#home"
          onClick={() => handleLinkClick("home")}
        >
          PRAVIN<span>.</span>
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav mx-auto gap-lg-3">

            <li className="nav-item">
              <a
                className={`nav-link ${activeLink === "home" ? "active" : ""}`}
                href="#home"
                onClick={() => handleLinkClick("home")}
              >
                <i className="bi bi-house-door me-1"></i>
                Home
              </a>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link ${activeLink === "about" ? "active" : ""}`}
                href="#about"
                onClick={() => handleLinkClick("about")}
              >
                <i className="bi bi-person me-1"></i>
                About
              </a>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link ${activeLink === "skills" ? "active" : ""}`}
                href="#skills"
                onClick={() => handleLinkClick("skills")}
              >
                <i className="bi bi-code-slash me-1"></i>
                Skills
              </a>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link ${activeLink === "projects" ? "active" : ""}`}
                href="#projects"
                onClick={() => handleLinkClick("projects")}
              >
                <i className="bi bi-briefcase me-1"></i>
                Projects
              </a>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link ${activeLink === "contact" ? "active" : ""}`}
                href="#contact"
                onClick={() => handleLinkClick("contact")}
              >
                <i className="bi bi-envelope me-1"></i>
                Contact
              </a>
            </li>

          </ul>

          {/* Hire Me Button */}
          <a
            href="#contact"
            className="navbar-hire-btn"
            onClick={() => handleLinkClick("contact")}
          >
            Hire Me
            <i className="bi bi-arrow-up-right ms-2"></i>
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
