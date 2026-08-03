import { Container, Row, Col, ProgressBar } from "react-bootstrap";
import {
    FaReact,
    FaNodeJs,
    FaPython,
    FaHtml5,
    FaCss3Alt,
    FaJsSquare,
    FaBootstrap,
    FaGitAlt,
} from "react-icons/fa";
import {
    SiExpress,
    SiMongodb,
    SiMysql,
    SiPostman,
    SiDjango,
    SiGithub,
} from "react-icons/si";

const Skills = () => {
    return (
        <section className="skills-section" id="skills">
            <Container>

                <div className="section-title text-center mb-5">
                    <h2>My Skills</h2>
                    <p>Technologies I work with</p>
                </div>

                <Row>

                    {/* Frontend */}
                    <Col lg={6} className="mb-4">
                        <div className="skill-card">
                            <h3>Frontend</h3>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><FaReact /> React</span>
                                    <span>90%</span>
                                </div>
                                <ProgressBar now={90} />
                            </div>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><FaJsSquare /> JavaScript</span>
                                    <span>88%</span>
                                </div>
                                <ProgressBar now={88} />
                            </div>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><FaBootstrap /> Bootstrap</span>
                                    <span>92%</span>
                                </div>
                                <ProgressBar now={92} />
                            </div>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><FaHtml5 /> HTML / CSS</span>
                                    <span>95%</span>
                                </div>
                                <ProgressBar now={95} />
                            </div>

                        </div>
                    </Col>

                    {/* Backend */}

                    <Col lg={6} className="mb-4">

                        <div className="skill-card">

                            <h3>Backend</h3>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><FaNodeJs /> Node.js</span>
                                    <span>90%</span>
                                </div>
                                <ProgressBar now={90} />
                            </div>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><SiExpress /> Express</span>
                                    <span>88%</span>
                                </div>
                                <ProgressBar now={88} />
                            </div>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><SiDjango /> Django</span>
                                    <span>85%</span>
                                </div>
                                <ProgressBar now={85} />
                            </div>

                            <div className="skill-item">
                                <div className="skill-title">
                                    <span><FaPython /> Python</span>
                                    <span>85%</span>
                                </div>
                                <ProgressBar now={85} />
                            </div>

                        </div>

                    </Col>

                    {/* Database */}

                    <Col lg={6}>

                        <div className="skill-card">

                            <h3>Database</h3>

                            <div className="tools-grid">

                                <div><SiMongodb /> MongoDB</div>

                                <div><SiMysql /> MySQL</div>

                            </div>

                        </div>

                    </Col>

                    {/* Tools */}

                    <Col lg={6}>

                        <div className="skill-card">

                            <h3>Tools</h3>

                            <div className="tools-grid">

                                <div><FaGitAlt /> Git</div>

                                <div><SiGithub /> GitHub</div>

                                <div><SiPostman /> Postman</div>

                                <div>VS Code</div>

                            </div>

                        </div>

                    </Col>

                </Row>

            </Container>
        </section>
    );
};

export default Skills;