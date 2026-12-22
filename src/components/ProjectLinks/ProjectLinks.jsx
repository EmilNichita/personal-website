import React from "react";
import "../projectLanguages/ProjectLanguages.css"; // shared icon-list styles
import { OverlayTrigger, Tooltip } from "react-bootstrap";

function ProjectLinks(props) {
  function openInNewTab(event, url) {
    event.stopPropagation(); // don't also trigger the parent card's click
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <div className="software-skills-main-div">
        <ul className="dev-icons-languages">
          {props.logos.map((logo) => {
            return (
              <OverlayTrigger
                key={logo.name}
                placement={"top"}
                overlay={
                  <Tooltip id={`tooltip-top`}>
                    <strong>{logo.name}</strong>
                  </Tooltip>
                }
              >
                <li
                  className="software-skill-inline-languages"
                  name={logo.skillName}
                  onClick={(event) => openInNewTab(event, logo.url)}
                >
                  <span
                    className="iconify"
                    data-icon={logo.iconifyClass}
                    data-inline="false"
                  ></span>
                </li>
              </OverlayTrigger>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default ProjectLinks;
