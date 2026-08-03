import { Container, Button } from "react-bootstrap";
import { FaBriefcase, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Experience = () => {
    return (
        <section className="experience-section" id="experience">

            <Container>

                <div className="section-title text-center mb-5">
                    <h2>Experience</h2>
                    <p>My Professional Journey</p>
                </div>

                <div className="timeline">

                    {/* Internship */}

                    <div className="timeline-item">

                        <div className="timeline-icon">
                            <FaBriefcase />
                        </div>

                        <div className="timeline-content">

                            <span className="timeline-date">
                                Jan 2026 – Mar 2026
                            </span>

                            <h3>Software Development Intern</h3>

                            <h5>AccioJob</h5>

                            <ul>

                                <li>
                                    Developed a MERN Stack e-commerce application
                                    supporting 100+ users.
                                </li>

                                <li>
                                    Built secure RESTful APIs for authentication,
                                    products, cart and order management.
                                </li>

                                <li>
                                    Implemented JWT Authentication and
                                    Role-Based Access Control (RBAC).
                                </li>

                                <li>
                                    Optimized React components and MongoDB
                                    queries to improve application performance.
                                </li>

                            </ul>

                            <div className="tech-stack">
                                <span>React</span>
                                <span>Node.js</span>
                                <span>Express</span>
                                <span>MongoDB</span>
                                <span>JWT</span>
                            </div>

                            <div className="experience-links mt-4">

                                <Button
                                    variant="dark"
                                    href="https://github.com/akashmahtha/E-commerce"
                                    target="_blank"
                                >
                                    <FaGithub /> GitHub
                                </Button>

                            </div>

                        </div>

                    </div>

                    {/* Freelancing */}

                    <div className="timeline-item">

                        <div className="timeline-icon">
                            <FaBriefcase />
                        </div>

                        <div className="timeline-content">

                            <span className="timeline-date">
                                2026 – Present
                            </span>

                            <h3>Full Stack Developer (Freelance)</h3>

                            <h5>KunalMart – Grocery E-Commerce Platform</h5>

                            <ul>

                                <li>
                                    Developed and deployed a full-stack grocery
                                    e-commerce platform using the MERN Stack.
                                </li>

                                <li>
                                    Designed and integrated REST APIs for
                                    authentication, products, cart, orders,
                                    coupons and admin management.
                                </li>

                                <li>
                                    Implemented JWT Authentication and
                                    Role-Based Access Control (RBAC).
                                </li>

                                <li>
                                    Optimized MongoDB queries, tested APIs using
                                    Postman and maintained the production application.
                                </li>

                            </ul>

                            <div className="tech-stack">
                                <span>React</span>
                                <span>Node.js</span>
                                <span>Express</span>
                                <span>MongoDB</span>
                                <span>JWT</span>
                            </div>

                            <div className="experience-links mt-4">

                                <Button
                                    variant="dark"
                                    href="https://github.com/akashmahtha/kunalmart"
                                    target="_blank"
                                    className="me-3"
                                >
                                    <FaGithub /> GitHub
                                </Button>

                                <Button
                                    href="https://your-live-demo-link.com"
                                    target="_blank"
                                >
                                    <FaExternalLinkAlt /> Live Demo
                                </Button>

                            </div>

                        </div>

                    </div>

                </div>

            </Container>

        </section>
    );
};

export default Experience;