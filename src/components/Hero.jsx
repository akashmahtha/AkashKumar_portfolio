import { Container, Row, Col, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
    return (
        <section className="hero-section" id="home">

            <Container fluid className="px-lg-5 px-4">

                <Row className="align-items-center justify-content-between min-vh-100">

                    <Col lg={6}>

                        <p className="hello-text">
                            Hello, I'm
                        </p>

                        <h1 className="hero-name">
                            Akash Kumar
                        </h1>

                        <h2 className="hero-title">
                            Full Stack Developer
                        </h2>

                        <p className="hero-description">

                            Passionate Full Stack Developer specializing in
                            React, Node.js, Express, MongoDB and Django.
                            I enjoy building scalable web applications,
                            clean user interfaces and efficient backend APIs.

                        </p>

                        <div className="hero-buttons">

                            <Button className="btn-primary-custom">
                                View Projects
                            </Button>

                            <Button
                                variant="outline-light"
                                className="btn-outline-custom"
                            >
                                Download Resume
                            </Button>

                        </div>

                        <div className="social-icons">

                            <a href="https://github.com/akashmahtha">
                                <FaGithub />
                            </a>

                            <a href="#">
                                <FaLinkedin />
                            </a>

                        </div>

                    </Col>

                    <Col lg={6} className="text-center">

                        <div className="image-wrapper">

                            <img
                                src="/profile.png"
                                alt="Akash Kumar"
                                className="hero-image"
                            />

                        </div>

                    </Col>

                </Row>

            </Container>

        </section>
    );
};

export default Hero;