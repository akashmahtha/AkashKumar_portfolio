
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
                                <a href="mailto:mahthaakash@gmail.com">
                                    mahthaakash@gmail.com
                                </a>
                            </div>

                            <div className="info-item">
                                <FaPhoneAlt />
                                <a href="tel:+918797627574">
                                    +91 8797627574
                                </a>
                            </div>

                            <div className="info-item">
                                <FaMapMarkerAlt />
                                <span>Kolkata, West Bengal, India</span>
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

                    <Col lg={7}>

                        <Form
                            className="contact-form"
                            action="mailto:mahthaakash@gmail.com"
                            method="POST"
                            encType="text/plain"
                        >

                            <Form.Group className="mb-4">
                                <Form.Control
                                    type="text"
                                    name="Name"
                                    placeholder="Your Name"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Control
                                    type="email"
                                    name="Email"
                                    placeholder="Your Email"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Control
                                    type="text"
                                    name="Subject"
                                    placeholder="Subject"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Control
                                    as="textarea"
                                    rows={6}
                                    name="Message"
                                    placeholder="Your Message"
                                    required
                                />
                            </Form.Group>

                            <Button type="submit" className="send-btn">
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
