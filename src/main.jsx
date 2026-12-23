import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import "bootstrap/dist/css/bootstrap.min.css";

// import "./assets/css/global.css";
import "./assets/css/navbar.css";
import "./assets/css/hero.css";
import "./assets/css/about.css";
import "./assets/css/skills.css";
import "./assets/css/experience.css";
import "./assets/css/projects.css";
import "./assets/css/contact.css";
import "./assets/css/education.css";
// import "./assets/css/footer.css";
import "./assets/css/FreelanceProjects.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
