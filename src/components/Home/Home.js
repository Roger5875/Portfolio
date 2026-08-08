import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import Techstack from "../About/Techstack";
import Github from "../About/Github";
import { AiFillGithub, AiOutlineTwitter, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";

function Home() {
    return (
        <section>
            <Container fluid className="home-section" id="home">
                <Particle />
                <Container className="home-content">
                    <Row>
                        <Col md={7} className="home-header">
                            <h1 style={{ paddingBottom: 15 }} className="heading">
                                Hi There!{" "}
                                <span className="wave" role="img" aria-labelledby="wave">
                                    👋🏻
                                </span>
                            </h1>

                            <h1 className="heading-name">
                                I'M
                                <strong className="main-name"> ANIRUDDHA DESHPANDE</strong>
                            </h1>

                            <div style={{ padding: 50, textAlign: "left" }}>
                                <Type />
                            </div>
                        </Col>

                        <Col md={5} style={{ paddingBottom: 20 }}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <img 
                                    src={homeLogo} 
                                    alt="home pic" 
                                    className="img-fluid" 
                                    style={{ maxHeight: "450px" }} 
                                />
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </Container>
            <Home2 />

            <Container>
                <Row style={{ paddingTop: "50px", paddingBottom: "80px" }} className="align-items-center">
                    <Col md={6} className="home-about-description">
                        <h1 className="heading">
                            LET'S<span className="main-name"> CONNECT</span>
                        </h1>
                        <p>
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to{" "}
                            <span className="purple">reach out</span> through any of these platforms.
                        </p>
                    </Col>
                    <Col md={6} className="home-about-social">
                        <ul className="home-about-social-links">
                            <li className="social-icons">
                                <a href="https://github.com/Roger5875" target="_blank" rel="noreferrer" className="icon-colour home-social-icons">
                                    <AiFillGithub />
                                </a>
                            </li>
                            <li className="social-icons">
                                <a
                                    href="https://x.com/DpandeAniruddha"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-colour home-social-icons"
                                >
                                    <AiOutlineTwitter />
                                </a>
                            </li>
                            <li className="social-icons">
                                <a
                                    href="https://www.linkedin.com/in/aniruddha-deshpande-b065322b6/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-colour home-social-icons"
                                >
                                    <FaLinkedinIn />
                                </a>
                            </li>
                            <li className="social-icons">
                                <a
                                    href="https://www.instagram.com/_aniruddha_d/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-colour home-social-icons"
                                >
                                    <AiFillInstagram />
                                </a>
                            </li>
                        </ul>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Home;