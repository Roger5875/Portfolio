import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hey there! 👋 I'm <span className="purple">Aniruddha Deshpande</span>, 
            a passionate software developer from <span className="purple">India</span>.
            <br />
            <br />
            I recently completed my internship at{" "}
            <span className="purple">JLL Technologies</span>, where I contributed 
            to enterprise-level applications and strengthened my{" "}
            <span className="purple">frontend development skills</span>.
            <br />
            <br />
            I love transforming ideas into interactive web applications and 
            constantly pushing myself to learn something new. Whether it's 
            developing full-stack projects, solving coding challenges, or 
            participating in hackathons, I'm always excited to build and innovate.
            <br />
            <br />
            When I'm away from the keyboard, you'll probably find me:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building side projects 💻
            </li>
            <li className="about-activity">
              <ImPointRight /> Participating in hackathons 🏆
            </li>
            <li className="about-activity">
              <ImPointRight /> Solving coding problems 🧩
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring AI and new technologies 🤖
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Git commit -m 'final_final_v2_really_final'" 😆
          </p>
          <footer className="blockquote-footer">Aniruddha</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;