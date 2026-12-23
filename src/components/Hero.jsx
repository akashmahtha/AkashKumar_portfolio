
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
    return (
        <section className="hero-section" id="home">

            <Container fluid className="px-lg-5 px-4">

                <Row className="align-items-center justify-content-between min-vh-100">

                    {/* Left Side - Introduction */}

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

                        {/* Hero Buttons */}

                        <div className="hero-buttons">

                            <Button
                                className="btn-primary-custom"
                                href="#projects"
                            >
                                View Projects
                            </Button>

                            <Button
                                variant="outline-light"
                                className="btn-outline-custom"
                                href="/Akash_Kumar_Resume.pdf"
                                download="Akash_Kumar_Resume.pdf"
                            >
                                Download Resume
                            </Button>

                        </div>

                        {/* Social Links */}

                        <div className="social-icons">

                            <a
                                href="https://github.com/akashmahtha"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://linkedin.com/in/your-profile"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>

                        </div>

                    </Col>

                    {/* Right Side - Profile Image */}

                   

                </Row>

            </Container>

        </section>
    );
};

export default Hero;
