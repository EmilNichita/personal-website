import { lazy, Suspense } from "react";
import { HashRouter, Redirect, Route, Switch } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Splash from "../pages/splash/Splash";
import { settings } from "../portfolio.jsx";

// Pages are loaded on demand to keep the initial bundle small.
const Home = lazy(() => import("../pages/home/HomeComponent"));
const Education = lazy(() => import("../pages/education/EducationComponent"));
const Experience = lazy(() => import("../pages/experience/Experience"));
const Projects = lazy(() => import("../pages/projects/Projects"));

const pages = [
  { path: "/home", component: Home },
  { path: "/experience", component: Experience },
  { path: "/education", component: Education },
  { path: "/projects", component: Projects },
];

export default function Main({ theme, setTheme }) {
  return (
    <HashRouter>
      <Suspense fallback={null}>
        <Switch>
          {/* The root path shows the splash screen if enabled, otherwise home. */}
          <Route exact path="/">
            {settings.isSplash ? <Splash /> : <Redirect to="/home" />}
          </Route>
          {settings.isSplash && <Route path="/splash" component={Splash} />}
          {pages.map(({ path, component: Page }) => (
            <Route key={path} path={path}>
              <Layout theme={theme} setTheme={setTheme}>
                <Page theme={theme} />
              </Layout>
            </Route>
          ))}
          <Redirect to="/" />
        </Switch>
      </Suspense>
    </HashRouter>
  );
}
