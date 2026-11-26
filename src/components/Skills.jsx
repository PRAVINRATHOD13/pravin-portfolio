
import React from "react";

const skills = [
  { name: "HTML5", icon: "devicon-html5-plain colored" },
  { name: "CSS3", icon: "devicon-css3-plain colored" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "React JS", icon: "devicon-react-original colored" },
  { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
  { name: "Python", icon: "devicon-python-plain colored" },
  { name: "Django", icon: "devicon-django-plain" },
  { name: "Node JS", icon: "devicon-nodejs-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "MySQL", icon: "devicon-mysql-plain colored" },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-card">

        {/* Vertical Title */}
        <div className="vertical-skills">
          Skills
        </div>

        {/* Skills Content */}
        <div className="skills-content">
          <h2>What I Do</h2>

          <p className="skills-description">
            I am a Full Stack Developer passionate about
            creating modern, responsive and user-friendly
            web applications using modern technologies.
          </p>

          {/* Skills Grid */}
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <i className={skill.icon} aria-hidden="true"></i>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;
