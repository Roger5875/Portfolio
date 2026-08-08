import React from "react";
import { Col, Row } from "react-bootstrap";
import C from "../../Assets/TechIcons/C++.svg";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Docker from "../../Assets/TechIcons/Docker.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import Redux from "../../Assets/TechIcons/Redux.svg";
import MUI from "../../Assets/TechIcons/MUI.svg";
import Postman from "../../Assets/TechIcons/Postman.svg";
import Express from "../../Assets/TechIcons/Express.svg";
import Prisma from "../../Assets/TechIcons/prisma.svg";
import Axios from "../../Assets/TechIcons/axios.svg";
import AgGrid from "../../Assets/TechIcons/AgGrid.png";
import TRIRIGA from "../../Assets/TechIcons/TRIRIGA.png";
import HTML5 from "../../Assets/TechIcons/html5.svg";
import CSS3 from "../../Assets/TechIcons/css3.svg";

function Techstack() {
    return (
        <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
            <Col xs={4} md={2} className="tech-icons">
                <img src={C} alt="C++" />
                <div className="tech-icons-text">C++</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Javascript} alt="javascript" />
                <div className="tech-icons-text">JavaScript</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={HTML5} alt="html5" />
                <div className="tech-icons-text">HTML5</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={CSS3} alt="css3" />
                <div className="tech-icons-text">CSS3</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={ReactIcon} alt="react" />
                <div className="tech-icons-text">React.js</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Redux} alt="redux" />
                <div className="tech-icons-text">Redux</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={MUI} alt="mui" />
                <div className="tech-icons-text">Material UI</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={AgGrid} alt="AgGrid" style={{ width: "25px", height: "auto" }} />
                <div className="tech-icons-text">AG Grid</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Node} alt="node" />
                <div className="tech-icons-text">Node.js</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Express} alt="Express" style={{ width: "25px", height: "auto" }} />
                <div className="tech-icons-text">Express.js</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={SQL} alt="SQL" />
                <div className="tech-icons-text">PostgreSQL</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Prisma} alt="Prisma" style={{ width: "25px", height: "auto" }} />
                <div className="tech-icons-text">Prisma</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={SQL} alt="SQL" />
                <div className="tech-icons-text">SQL</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={TRIRIGA} alt="TRIRIGA" style={{ width: "25px", height: "auto" }} />
                <div className="tech-icons-text">IBM TRIRIGA</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Axios} alt="Axios" style={{ width: "25px", height: "auto" }} />
                <div className="tech-icons-text">Axios</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Git} alt="git" />
                <div className="tech-icons-text">Git</div>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
                <img src={Docker} alt="docker" />
                <div className="tech-icons-text">Docker</div>
            </Col>
        </Row>
    );
}

export default Techstack;
