
import React, { useEffect, useState } from "react";

function Hero() {
  const roles = [
    "Full Stack Developer",
    "React.js Developer",
    "Python Developer",
    "Web Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (pause) {
        setPause(false);
        setDeleting(true);
        return;
      }

      if (!deleting) {
        const nextText = currentRole.substring(
          0,
          displayText.length + 1
        );

        setDisplayText(nextText);

        if (nextText === currentRole) {
          setPause(true);
        }
      } else {
        const nextText = currentRole.substring(
          0,
          displayText.length - 1
        );

        setDisplayText(nextText);

        if (nextText === "") {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, pause ? 1200 : deleting ? 45 : 100);

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex, pause]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow"></div>

      <div className="container">
        <div className="row align-items-center min-vh-100">

          {/* LEFT CONTENT */}
          <div className="col-lg-7 hero-content">

            <span className="hero-badge">
              <i className="bi bi-code-slash me-2"></i>
              Welcome To My Portfolio
            </span>

            <p className="hero-intro mt-4">
              HELLO, I'M
            </p>

            <h1 className="hero-title">
              PRAVIN <span>RATHOD</span>
            </h1>

            <h2 className="hero-subtitle">
              I'm a{" "}
              <span className="typing-text">{displayText}</span>
              <span className="typing-cursor">|</span>
            </h2>

            <p className="hero-description">
              I am a Computer Science and Engineering graduate
              passionate about building modern, responsive and
              user-friendly web applications using React.js,
              JavaScript, Python and Django.
            </p>

            {/* BUTTONS */}
            <div className="hero-buttons">

              <a href="#projects" className="btn btn-primary btn-lg">
                Explore My Work
                <i className="bi bi-arrow-right ms-2"></i>
              </a>

              <a
                href="/Pravin_Rathod_Resume.pdf"
                download="Pravin_resume_2026.pdf"
                className="btn btn-outline-primary btn-lg"
              >
                Download CV
                <i className="bi bi-download ms-2"><href/></i>
              </a>

            </div>

            {/* SOCIAL LINKS */}
            <div className="hero-social mt-4">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>

            </div>
          </div>

          {/* RIGHT PROFILE IMAGE */}
          <div className="col-lg-5 text-center mt-5 mt-lg-0">

            <div className="profile-wrapper">

              <div className="profile-glow"></div>
              <div className="profile-ring"></div>

              <div className="hero-image-box">
                <img
                  src="/PR.jpeg"
                  alt="Pravin Rathod"
                  className="profile-photo"
                />
              </div>

              {/* FLOATING BADGES */}
              <div className="floating-card floating-card-one">
                <i className="bi bi-patch-check-fill"></i>
                Developer
              </div>

              <div className="floating-card floating-card-two">
                <i className="bi bi-code-slash"></i>
                React.js
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
