import React from "react";
import ProjectCard from "../../components/ProjectCard/ProjectCard.jsx";
import { Fade } from "react-awesome-reveal";
import { projectsHeader, projects } from "../../portfolio.jsx";
import "./Projects.css";
import ProjectsImg from "./ProjectsImg.jsx";

function Projects(props) {
  const theme = props.theme;

  return (
    <div className="projects-main">
      <div className="basic-projects">
        <Fade triggerOnce duration={2000} distance="40px">
          <div className="projects-heading-div">
            <div className="projects-heading-img-div">
              <ProjectsImg theme={theme} />
            </div>
            <div className="projects-heading-text-div">
              <h1
                className="projects-heading-text"
                style={{ color: theme.text }}
              >
                {projectsHeader.title}
              </h1>
              <p
                className="projects-header-detail-text subTitle"
                style={{ color: theme.secondaryText }}
              >
                {projectsHeader.description}
              </p>
            </div>
          </div>
        </Fade>
      </div>
      <div className="repo-cards-div-main">
        {projects.data.map((repo) => (
          <ProjectCard key={repo.id} repo={repo} theme={theme} />
        ))}
      </div>
      <br />
      <br />
      <br />
      <a
        className={`general-btn ${
          theme.name === "light" ? "btn-light" : "btn-dark"
        }`}
        href="https://github.com/EmilNichita"
      >
        More Projects (Github)
      </a>
      <br />
      <br />
    </div>
  );
}

export default Projects;
