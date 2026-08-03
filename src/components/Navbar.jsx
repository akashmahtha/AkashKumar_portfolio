import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navigation = () => {
    return (
        <Navbar expand="lg" fixed="top" className="custom-navbar">
            <Container fluid className="px-lg-5 px-4">

                <Navbar.Brand href="#home" className="logo">
                    Akash<span>.</span>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar-nav" />

                <Navbar.Collapse id="navbar-nav">

                    <Nav className="ms-auto align-items-center">

                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#about">About</Nav.Link>
                        <Nav.Link href="#skills">Skills</Nav.Link>
                        <Nav.Link href="#projects">Projects</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>

                        <a href="https://github.com/akashmahtha" className="nav-icon">
                            <FaGithub />
                        </a>

                        <a href="https://linkedin.com/" className="nav-icon">
                            <FaLinkedin />
                        </a>

                        <Button className="resume-btn">
                            Resume
                        </Button>

                    </Nav>

                </Navbar.Collapse>

            </Container>
        </Navbar>
    );
};

export default Navigation;