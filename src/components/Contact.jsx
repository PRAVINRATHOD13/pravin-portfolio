
import React from "react";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-card">

        {/* Vertical Title */}
        <div className="contact-vertical-title">
          CONTACT
        </div>

        {/* Contact Content */}
        <div className="contact-content">
          <h2>Let's Connect</h2>

          <p className="contact-subtitle">
            Have a project or opportunity? Let's talk!
          </p>

          {/* Contact Details */}
          <div className="contact-details">

            {/* Email */}
            <a
              href="mailto:rathodpravin0038@gmail.com"
              className="contact-item"
            >
              <i className="bi bi-envelope-fill"></i>

              <div>
                <span>Email</span>
                <h4>rathodpravin0038@gmail.com</h4>
              </div>
            </a>

            {/* Location */}
            <div className="contact-item">
              <i className="bi bi-geo-alt-fill"></i>

              <div>
                <span>Location</span>
                <h4>Beed, Maharashtra, India</h4>
              </div>
            </div>

          </div>

          {/* Social Links */}
          <div className="contact-socials">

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

          {/* Email Button */}
          <a
            href="mailto:your-email@example.com"
            className="contact-btn"
          >
            Send Me an Email
            <i className="bi bi-arrow-up-right ms-2"></i>
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;
