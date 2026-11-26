
import React from "react";

const projects = [
  {
    number: "01",
    name: "Zestore",
    type: "E-Commerce Website",
    description:
      "A modern online shopping website inspired by quick-commerce platforms, built with React and web technologies.",
    technologies: ["React.js", "HTML", "CSS", "Bootstrap"],
    link: "https://zestorecom.web.app/",
    button: "Live Demo",
  },
  {
    number: "02",
    name: "Student Management System",
    type: "Practice Project",
    description:
      "A sample project concept for managing student information, records and academic details.",
    technologies: ["Python", "Django", "HTML", "CSS"],
    link: "#",
    button: "Demo Soon",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-card">

        {/* Vertical Title */}
        <div className="projects-vertical-title">
          PROJECTS
        </div>

        {/* Projects Content */}
        <div className="projects-content">
          <h2>My Projects</h2>

          <p className="projects-subtitle">
            Some of my work and development projects
          </p>

          {/* Projects Grid */}
          <div className="projects-grid">
            {projects.map((project) => (
              <div className="project-card" key={project.number}>

                <div className="project-number">
                  {project.number}
                </div>

                <h3>{project.name}</h3>

                <span className="project-type">
                  {project.type}
                </span>

                <p>{project.description}</p>

                {/* Technologies */}
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {/* Project Button */}
                <a
                  href={project.link}
                  target={project.link === "#" ? undefined : "_blank"}
                  rel={
                    project.link === "#"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="project-btn"
                  onClick={(event) => {
                    if (project.link === "#") {
                      event.preventDefault();
                    }
                  }}
                  aria-disabled={project.link === "#"}
                >
                  {project.button}
                  <i className="bi bi-arrow-up-right ms-2"></i>
                </a>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;
