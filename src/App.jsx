import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
// import Github from "./components/Github";
import Contact from "./components/Contact";
// import Footer from "./components/Footer";
import FreelanceProjects from "./components/FreelanceProjects";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <FreelanceProjects />

      <Education />
      {/* <Github /> */}
      <Contact />
      {/* // <Footer /> */}
    </>
  );
}

export default App;