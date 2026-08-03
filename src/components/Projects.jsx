import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        id: 1,
        title: "AI Resume Screening & Job Recommendation System",
        image: "/projects/resume-ai.png",
        description:
            "AI-powered resume screening platform that analyzes resumes, provides personalized job recommendations, and features secure authentication with an interactive dashboard.",

        tech: [
            "React.js",
            "Django",
            "Python",
            "SQLite",
            "REST API",
            "NLP",
        ],

        github:
            "https://github.com/akashmahtha/Resume_Screeing_job_recoma",

        live: "https://your-live-link.com",
    },

    {
        id: 2,
        title: "Student Question Hub",
        image: "/projects/student-question-hub.png",
        description:
            "Developed a role-based web application with secure authentication and dashboard features. Built RESTful APIs for question posting, answering, and user management while improving user engagement through a gamified reward system.",

        tech: [
            "React.js",
            "Django",
            "MySQL",
            "REST API",
        ],

        github:
            "https://github.com/akashmahtha/sh",

        live: "https://your-live-link.com",
    },

    {
        id: 3,
        title: "Store Rating System",
        image: "/projects/store-rating.png",
        description:
            "Developed a full-stack store rating application with secure authentication, role-based access, responsive React interfaces, and RESTful APIs for user, store, and rating management.",

        tech: [
            "React.js",
            "Node.js",
            "Express.js",
            "MySQL",
        ],

        github:
            "https://github.com/akashmahtha/store-rating-system",

        live: "https://your-live-link.com",
    },

    {
        id: 4,
        title: "Garments Expense Tracking System",
        image: "/projects/garments-expense.png",
        description:
            "Developed a Django-based expense tracking system with automated calculations and reporting. Enhanced performance through query optimization and reduced manual effort using process automation.",

        tech: [
            "Django",
            "Python",
            "SQLite",
            "Bootstrap",
        ],

        github:
            "https://github.com/akashmahtha/garments-expense-tracker",

        live: "https://your-live-link.com",
    },

    {
        id: 5,
        title: "Sohra UPVC Website",
        image: "/projects/sohra-upvc.png",
        description:
            "Developed a responsive business website for a freelance client. Built backend APIs with MySQL integration, deployed the application, and provided post-deployment support and maintenance.",

        tech: [
            "React.js",
            "Node.js",
            "Express.js",
            "MySQL",
        ],

        github:
            "https://github.com/akashmahtha/sohra-upvc",

        live:
            "https://sohra-upvc-jii3.onrender.com",
    },
];

const Projects = () => {
    return (
        <section className="projects-section" id="projects">
            <Container>

                <div className="section-title text-center mb-5">
                    <h2>Featured Projects</h2>
                    <p>Some of my recent work</p>
                </div>

                <Row>

                    {projects.map((project) => (
                        <Col lg={6} md={6} className="mb-4" key={project.id}>

                            <Card className="project-card h-100">

                                <Card.Img
                                    variant="top"
                                    src={project.image}
                                    alt={project.title}
                                />

                                <Card.Body className="d-flex flex-column">

                                    <Card.Title>
                                        {project.title}
                                    </Card.Title>

                                    <Card.Text>
                                        {project.description}
                                    </Card.Text>

                                    <div className="tech-list">

                                        {project.tech.map((tech, index) => (
                                            <span key={index}>
                                                {tech}
                                            </span>
                                        ))}

                                    </div>

                                    <div className="project-buttons mt-auto">

                                        <Button
                                            variant="dark"
                                            href={project.github}
                                            target="_blank"
                                        >
                                            <FaGithub className="me-2" />
                                            GitHub
                                        </Button>



                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>
                    ))}

                </Row>

            </Container>
        </section>
    );
};

export default Projects;