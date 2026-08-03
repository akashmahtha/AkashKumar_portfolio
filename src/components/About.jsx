import { Container, Row, Col } from "react-bootstrap";
import {
    FaCode,
    FaLaptopCode,
    FaServer,
    FaDatabase,
} from "react-icons/fa";

const About = () => {
    return (
        <section className="about-section" id="about">
            <Container>

                <div className="section-title text-center">
                    <h2>About Me</h2>
                    <p>Get to know me better</p>
                </div>

                <Row className="align-items-center mt-5">

                    <Col lg={6}>
                        <h3 className="about-heading">
                            Full Stack Developer
                        </h3>

                        <p className="about-text">
                            I'm Akash Kumar, a Full Stack Developer specializing in MERN Stack
                            and Django. I enjoy building responsive web applications,
                            REST APIs and solving real-world problems through clean,
                            scalable and maintainable code.
                        </p>

                        <p className="about-text">
                            I have experience working with React, Node.js, Express,
                            MongoDB, Django, MySQL and REST APIs. I enjoy learning
                            new technologies and continuously improving my development skills.
                        </p>
                    </Col>

                    <Col lg={6}>
                        <Row>

                            <Col md={6}>
                                <div className="about-card">
                                    <FaCode />
                                    <h5>Frontend</h5>
                                    <p>React, Bootstrap, JavaScript</p>
                                </div>
                            </Col>

                            <Col md={6}>
                                <div className="about-card">
                                    <FaServer />
                                    <h5>Backend</h5>
                                    <p>Node.js, Express, Django</p>
                                </div>
                            </Col>

                            <Col md={6}>
                                <div className="about-card">
                                    <FaDatabase />
                                    <h5>Database</h5>
                                    <p>MongoDB, MySQL, SQLite</p>
                                </div>
                            </Col>

                            <Col md={6}>
                                <div className="about-card">
                                    <FaLaptopCode />
                                    <h5>Projects</h5>
                                    <p>AI, MERN & Django Applications</p>
                                </div>
                            </Col>

                        </Row>
                    </Col>

                </Row>

            </Container>
        </section>
    );
};

export default About;