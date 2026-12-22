import React from "react";
import { Route, Switch, HashRouter } from "react-router-dom";
import Home from "../pages/home/HomeComponent";
import Splash from "../pages/splash/Splash";
import Education from "../pages/education/EducationComponent";
import Experience from "../pages/experience/Experience";
import Papers from "../pages/papers/PapersComponent";
import Projects from "../pages/projects/Projects";
import { settings } from "../portfolio.jsx";

const pages = [
  { path: "/home", component: Home },
  { path: "/experience", component: Experience },
  { path: "/education", component: Education },
  { path: "/papers", component: Papers },
  { path: "/projects", component: Projects },
];

export default function Main({ theme, setTheme }) {
  // The root path shows the splash screen if enabled, otherwise the home page.
  const routes = [
    { path: "/", exact: true, component: settings.isSplash ? Splash : Home },
    ...(settings.isSplash ? [{ path: "/splash", component: Splash }] : []),
    ...pages,
  ];

  return (
    <HashRouter basename="/">
      <Switch>
        {routes.map(({ path, exact, component: Page }) => (
          <Route
            key={path}
            path={path}
            exact={exact}
            render={(props) => (
              <Page {...props} theme={theme} setTheme={setTheme} />
            )}
          />
        ))}
      </Switch>
    </HashRouter>
  );
}
