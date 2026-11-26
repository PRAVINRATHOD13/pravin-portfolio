
import React from "react";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-card">

        {/* Vertical Title */}
        <div className="about-vertical-title">
          ABOUT
        </div>

        {/* About Content */}
        <div className="about-content">
          <h2>Who I Am</h2>

          <p className="about-description">
            Hello! I am Pravin Rathod, a Computer Science
            and Engineering graduate passionate about
            developing modern and responsive web applications.
            I enjoy learning new technologies and creating
            useful digital experiences.
          </p>

          {/* Personal Details */}
          <div className="about-details">

            <div className="about-detail-box">
              <span>NAME</span>
              <h4>Pravin Rathod</h4>
            </div>

            <div className="about-detail-box">
              <span>EDUCATION</span>
              <h4>B.Tech CSE</h4>
            </div>

            <div className="about-detail-box">
              <span>COLLEGE</span>
              <h4>Aditya Engineering College</h4>
            </div>

            <div className="about-detail-box">
              <span>ROLE</span>
              <h4>Full Stack Developer</h4>
            </div>

          </div>

          {/* Connect Button */}
          <a href="#contact" className="about-btn">
            Let's Connect
            <i className="bi bi-arrow-up-right ms-2"></i>
          </a>

        </div>
      </div>
    </section>
  );
}

export default About;
