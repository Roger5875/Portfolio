import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import carbon from "../../Assets/Projects/blog.png";
import booktale from "../../Assets/Projects/blog.png";
import dungeon from "../../Assets/Projects/blog.png";
import blog from "../../Assets/Projects/blog.png";
import bloodbank from "../../Assets/Projects/blog.png";
import arduino from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />

      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>

        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          
          {/* Carbon Tracker */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={carbon}
              isBlog={false}
              title="Carbon Tracker"
              description="A web-based platform designed to help small and medium-sized enterprises track, analyze, and manage their carbon emissions. The system provides emission calculations, data management, and insights to help businesses understand and reduce their environmental impact."
              ghLink="https://github.com/Roger5875"
            />
          </Col>

          {/* BookTale */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={booktale}
              isBlog={false}
              title="BookTale"
              description="A full-stack book note tracking application that allows users to maintain personal notes and information about their books. It uses the OpenLibrary API to fetch book covers and metadata using ISBN, with PostgreSQL and Prisma for persistent data management."
              ghLink="https://github.com/Roger5875"
            />
          </Col>

          {/* AI Dungeon Master */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={dungeon}
              isBlog={false}
              title="AI Dungeon Master"
              description="An AI-powered interactive dungeon master application built with Next.js and React. The application uses the Gemini API to dynamically generate immersive game scenarios, characters, events, and responses based on the player's actions."
              ghLink="https://github.com/Roger5875"
            />
          </Col>

          {/* Blog Application */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={blog}
              isBlog={false}
              title="Blog Application"
              description="A full-stack blog web application built using Node.js, Express.js, EJS, and PostgreSQL. It implements CRUD operations for creating, editing, viewing, and deleting blog posts with server-side rendering."
              ghLink="https://github.com/Roger5875"
            />
          </Col>

          {/* Blood Bank */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bloodbank}
              isBlog={false}
              title="Blood Bank Management System"
              description="A web-based blood bank management system designed to manage blood donors, blood availability, requests, and related records. The system provides an organized platform for managing blood bank operations."
              ghLink="https://github.com/Roger5875"
            />
          </Col>

          {/* Arduino Project */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={arduino}
              isBlog={false}
              title="Arduino Pipe Cutting Machine"
              description="An Arduino-based automated pipe cutting machine developed as part of the Jidnyasa exhibition. The system automates the pipe cutting process using sensors, control logic, and an Arduino microcontroller."
              ghLink="https://github.com/Roger5875"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;