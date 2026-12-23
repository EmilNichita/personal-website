import "../tooltip.css";
import "./SoftwareSkill.css";

function SoftwareSkill({ logos }) {
  return (
    <div className="software-skills-main-div">
      <ul className="dev-icons">
        {logos.map((logo) => (
          <li
            key={logo.skillName}
            className="software-skill-inline"
            data-tooltip={logo.skillName}
            aria-label={logo.skillName}
          >
            <span
              className="iconify"
              data-icon={logo.fontAwesomeClassname}
              style={logo.style}
              data-inline="false"
              aria-hidden="true"
            ></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SoftwareSkill;
