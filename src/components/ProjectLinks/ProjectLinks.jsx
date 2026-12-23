import "../tooltip.css";
import "./ProjectLinks.css";
import "../projectLanguages/ProjectLanguages.css"; // shared icon-list styles

function ProjectLinks({ logos }) {
  return (
    <div className="software-skills-main-div">
      <ul className="dev-icons-languages project-links">
        {logos.map((logo) => (
          <li key={logo.name} className="software-skill-inline-languages">
            <a
              href={logo.url}
              target="_blank"
              rel="noopener noreferrer"
              data-tooltip={logo.name}
              aria-label={logo.name}
            >
              <span
                className="iconify"
                data-icon={logo.iconifyClass}
                data-inline="false"
                aria-hidden="true"
              ></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectLinks;
