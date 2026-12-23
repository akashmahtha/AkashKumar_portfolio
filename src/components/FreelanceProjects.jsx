
import { Container, Row, Col, Card, Button } from "react-bootstrap";
// import "./FreelanceProjects.css";

const freelanceProjects = [
  {
    title: "Sohra UPVC",
    category: "Business Website",
    description:
      "A business website showcasing UPVC windows, doors and related products.",
    link: "https://sohraupvc.com",
  },
  {
    title: "NextGen Civil",
    category: "Construction Website",
    description:
      "A professional website for a civil construction business.",
    link: "https://nextgencivil.in",
  },
  {
    title: "Kunal Mart",
    category: "E-commerce Website",
    description:
      "An online shopping website developed for a business.",
    link: "https://www.kunalmart.com",
  },
  {
    title: "Mukhiya Election",
    category: "Election Website",
    description:
      "A website developed for an election-related project.",
    link: "https://mukhiyaelection.com",
  },
];

function FreelanceProjects() {
  return (
    <section className="freelance-section" id="freelance">
      <Container>
        <div className="section-title text-center mb-5">
          <h2>Freelance Projects</h2>
          <p>Real-World Projects for Clients</p>
        </div>

        <Row className="g-4">
          {freelanceProjects.map((project, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="freelance-card h-100">
                <Card.Body>
                  <span className="freelance-category">
                    {project.category}
                  </span>

                  <Card.Title>{project.title}</Card.Title>

                  <Card.Text>
                    {project.description}
                  </Card.Text>

                  <Button
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="freelance-btn"
                  >
                    View Live Website
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default FreelanceProjects;
