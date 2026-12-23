import React from "react";
import "./Header.css";
import { Fade } from "react-awesome-reveal";
import { NavLink } from "react-router-dom";
import { greeting, settings } from "../../portfolio.jsx";
import { CgSun } from "react-icons/cg/";
import { HiMoon } from "react-icons/hi";

function Header(props) {

  const { theme, setTheme } = props; // Destructure props

  const link = settings.isSplash ? "/splash" : "/home";

  function changeTheme() {
    const newTheme = theme.name === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  }

  const icon =
    theme.name === "dark" ? (
      <HiMoon
        strokeWidth={1}
        size={20}
        color={theme.name === "light" ? "#F9D784" : "#A7A7A7"}
      />
    ) : (
      <CgSun
        strokeWidth={1}
        size={20}
        color={theme.name === "light" ? "#F9D784" : "#A7A7A7"}
      />
    );

  const shadow_color = theme.name === "light" ? "#F7D774" : "#646464";

  return (
    <Fade triggerOnce duration={1000} distance="10px" direction="up">
      <div>
        <header className="header">
          <NavLink to={link} className="logo">
            <span className="logo-name" style={{ color: theme.text }}>
              {greeting.logo_name}
            </span>
          </NavLink>
          <input className="menu-btn" type="checkbox" id="menu-btn" aria-label="Toggle navigation menu" />
          <label className="menu-icon" htmlFor="menu-btn">
            <span className="navicon"></span>
          </label>
          <ul className="menu">
            <li>
              <NavLink
                className="homei"
                to="/home"
                activeStyle={{ fontWeight: "bold" }}
                style={{ color: theme.text }}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className="ec"
                to="/education"
                activeStyle={{ fontWeight: "bold" }}
                style={{ color: theme.text }}
              >
                Education
              </NavLink>
            </li>
            <li>
              <NavLink
                className="xp"
                to="/experience"
                activeStyle={{ fontWeight: "bold" }}
                style={{ color: theme.text }}
              >
                Experience
              </NavLink>
            </li>
            <li>
              <NavLink
                className="projects"
                to="/projects"
                activeStyle={{ fontWeight: "bold" }}
                style={{ color: theme.text }}
              >
                Projects
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                className={`theme-button ${
                  theme.name === "light" ? "theme-light" : "theme-dark"
                }`}
                style={{ "--shadow-color": shadow_color }}
                onClick={changeTheme}
                aria-label={`Switch to ${
                  theme.name === "light" ? "dark" : "light"
                } theme`}
              >
                {icon}
              </button>
            </li>
          </ul>
        </header>
      </div>
    </Fade>
  );
}

export default Header;
