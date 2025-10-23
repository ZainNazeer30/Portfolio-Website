import React from "react";
import "../styles/Experience.css";

function Experience() {
  return (
    <section className="Experience" id="Experience">
      <h2>Experience</h2>
      <p>Here is a quick summary of my most recent experiences:</p>

      <div className="exp-container">
          <div className="academic-exp">
            <ul className="exp-list">
              <h3>Academic Experience</h3>
              <li>
                I gained hands-on experience by building real projects including
                responsive websites, a real-time chat app.
              </li>
              <li>
                Strengthened my skills in HTML, CSS, JavaScript, React, Mongo db, Express, Node
                and Git.
              </li>
            </ul>
            <div className="exp-years">Nov 2024 - Present</div>
          </div>
        </div>
        <div className="intenship-exp">
          <ul className="exp-list">
          <h3>Node-JS Developer</h3>
            <li>
              Worked on various projects and contributed to the development
            </li>
            <li>
              Developed and optimized RESTful APIs using Node.js and Express.js.
            </li>
            <li>
              Built a real-time chat application using Socket.IO for instant messaging and event-based communication.
            </li>
            <li>
              Collaborated with the team to ensure scalability, security, and smooth performance of backend services.
            </li>
          </ul>
          <div className="exp-years">Jan 2025 - Feb 2025</div>
        </div>
    </section>
  );
}

export default Experience;
