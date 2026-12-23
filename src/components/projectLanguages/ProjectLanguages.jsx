import "../tooltip.css";
import "./ProjectLanguages.css";

function ProjectLanguages({ logos }) {
  return (
    <div className="software-skills-main-div">
      <ul className="dev-icons-languages">
        {logos.map((logo) => (
          <li
            key={logo.name}
            className="software-skill-inline-languages"
            data-tooltip={logo.name}
            aria-label={logo.name}
          >
            <span
              className="iconify"
              data-icon={logo.iconifyClass}
              data-inline="false"
              aria-hidden="true"
            ></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectLanguages;
