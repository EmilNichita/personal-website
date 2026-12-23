import React from "react";
import "./SocialMedia.css";
import { socialMediaLinks } from "../../portfolio";

export default function SocialMedia() {
  return (
    <div className="social-media-div">
      <a
        href={socialMediaLinks.github}
        className="icon-button github"
        aria-label="GitHub"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-github" aria-hidden="true"></i>
      </a>
      <a
        href={socialMediaLinks.linkedin}
        className="icon-button linkedin"
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-linkedin-in" aria-hidden="true"></i>
      </a>
      <a
        href={socialMediaLinks.facebook}
        className="icon-button facebook"
        aria-label="Facebook"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-facebook" aria-hidden="true"></i>
      </a>
      <a
        href={socialMediaLinks.instagram}
        className="icon-button instagram"
        aria-label="Instagram"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-instagram" aria-hidden="true"></i>
      </a>
    </div>
  );
}
