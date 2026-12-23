import ProjectLanguages from "../projectLanguages/ProjectLanguages";
import ProjectLinks from "../ProjectLinks/ProjectLinks";
import "./ProjectCard.css";
import { Fade } from "react-awesome-reveal";

export default function ProjectCard({ repo, theme }) {
  return (
    <div>
      <Fade triggerOnce duration={2000} distance="40px">
        <div
          className="project-card"
          style={{
            backgroundColor: theme.projectCard,
            boxShadow: `0px 10px 30px -15px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <div className="repo-name-div">
            <p className="repo-name">
              {/* The ::after of this link covers the whole card. */}
              <a
                className="repo-link"
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: theme.text }}
              >
                {repo.name}
              </a>
            </p>
          </div>
          <p className="repo-description" style={{ color: theme.text }}>
            {repo.description}
          </p>
          <div className="flexDiv">
            <div className="repo-details Leftitem">
              <ProjectLanguages logos={repo.languages} />
            </div>
            <div className="repo-details Rightitem">
              <ProjectLinks logos={repo.links} />
            </div>
          </div>
        </div>
      </Fade>
    </div>
  );
}
