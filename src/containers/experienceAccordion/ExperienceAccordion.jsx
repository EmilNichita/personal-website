import ExperienceCard from "../../components/experienceCard/ExperienceCard.jsx";
import "./ExperienceAccordion.css";

// Native <details> gives keyboard support and open/close state for free.
function ExperienceAccordion({ sections, theme }) {
  return (
    <div className="experience-accord">
      {sections.map((section) => (
        <details className="accord-panel" key={section.title}>
          <summary className="accord-title">{section.title}</summary>
          <div className="accord-content">
            {section.experiences.map((experience, idx) => (
              <ExperienceCard key={idx} experience={experience} theme={theme} />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export default ExperienceAccordion;
