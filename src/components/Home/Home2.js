import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={4} className="myAvtar">
            <img src={myImg} className="img-fluid" alt="avatar" />
          </Col>

          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a Software Engineer passionate about building scalable, 
              user-centric web applications that solve real-world problems. 
              Through my internship at{" "}
              <b className="purple">JLL Technologies</b>, I've gained hands-on 
              experience developing enterprise applications and collaborating in 
              Agile software development environments.
              <br />
              <br />
              I'm proficient in
              <i>
                <b className="purple">
                  {" "}
                  JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, 
                  PostgreSQL, and Prisma{" "}
                </b>
              </i>
              — and I enjoy building full-stack applications with clean architecture 
              and intuitive user experiences.
              <br />
              <br />
              My key areas of interest include
              <i>
                <b className="purple">
                  {" "}
                  Full-Stack Development, Frontend Engineering, Enterprise Software, 
                  Cloud Technologies, and AI-powered applications{" "}
                </b>
              </i>
              . I enjoy exploring new technologies and continuously improving my 
              software engineering skills.
              <br />
              <br />
              Outside of academics and work, I've participated in{" "}
              <b className="purple">12+ hackathons</b>, built multiple full-stack 
              projects, and enjoy solving challenging problems through innovative 
              and efficient solutions.
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;