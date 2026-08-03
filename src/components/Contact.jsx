import { Container, Row, Col, Form, Button } from "react-bootstrap";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin
} from "react-icons/fa";

const Contact = () => {
    return (
        <section className="contact-section" id="contact">

            <Container>

                <div className="section-title text-center mb-5">
                    <h2>Contact Me</h2>
                    <p>Let's build something amazing together.</p>
                </div>

                <Row className="g-5">

                    {/* Left Side */}

                    <Col lg={5}>

                        <div className="contact-info">

                            <h3>Get In Touch</h3>

                            <p>
                                I'm currently looking for Full Stack Developer
                                opportunities and freelance projects.
                                Feel free to reach out.
                            </p>

                            <div className="info-item">
                                <FaEnvelope />
                                <span>youremail@gmail.com</span>
                            </div>

                            <div className="info-item">
                                <FaPhoneAlt />
                                <span>+91 XXXXXXXXXX</span>
                            </div>

                            <div className="info-item">
                                <FaMapMarkerAlt />
                                <span>Pune, Maharashtra, India</span>
                            </div>

                            <div className="contact-social">

                                <a
                                    href="https://github.com/akashmahtha"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <FaGithub />
                                </a>

                                <a
                                    href="https://linkedin.com/in/your-profile"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <FaLinkedin />
                                </a>

                            </div>

                        </div>

                    </Col>

                    {/* Right Side */}

                    <Col lg={7}>

                        <Form className="contact-form">

                            <Form.Group className="mb-4">

                                <Form.Control
                                    type="text"
                                    placeholder="Your Name"
                                />

                            </Form.Group>

                            <Form.Group className="mb-4">

                                <Form.Control
                                    type="email"
                                    placeholder="Your Email"
                                />

                            </Form.Group>

                            <Form.Group className="mb-4">

                                <Form.Control
                                    type="text"
                                    placeholder="Subject"
                                />

                            </Form.Group>

                            <Form.Group className="mb-4">

                                <Form.Control
                                    as="textarea"
                                    rows={6}
                                    placeholder="Your Message"
                                />

                            </Form.Group>

                            <Button className="send-btn">
                                Send Message
                            </Button>

                        </Form>

                    </Col>

                </Row>

            </Container>

        </section>
    );
};

export default Contact;