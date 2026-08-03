import { Container } from "react-bootstrap";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
    return (
        <section className="education-section" id="education">

            <Container>

                <div className="section-title text-center mb-5">
                    <h2>Education</h2>
                    <p>My Academic Journey</p>
                </div>

                <div className="education-card">

                    <div className="education-icon">
                        <FaGraduationCap />
                    </div>

                    <div className="education-content">

                        <span className="education-date">
                            2024 – 2026
                        </span>

                        <h3>
                            Master of Computer Applications (MCA)
                        </h3>

                        <h5>
                            Parul University, Vadodara
                        </h5>

                        <p>
                            Focused on Full Stack Development, Software Engineering,
                            Data Structures & Algorithms, Database Management Systems,
                            Web Technologies, and Object-Oriented Programming.
                        </p>

                    </div>

                </div>

                <div className="education-card mt-4">

                    <div className="education-icon">
                        <FaGraduationCap />
                    </div>

                    <div className="education-content">

                        <span className="education-date">
                            2021 – 2024
                        </span>

                        <h3>
                            Bachelor of Computer Applications (BCA)
                        </h3>

                        <h5>
                            Techno India College of Technology, Kolkata
                        </h5>

                        <p>
                            Built a strong foundation in programming,
                            database management, networking, operating systems,
                            and software development.
                        </p>

                    </div>

                </div>

            </Container>

        </section>
    );
};

export default Education;