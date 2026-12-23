import { useLayoutEffect, useState } from "react";
import "./App.css";
import { applyTheme, getInitialTheme, themes } from "./theme";
import Main from "./containers/Main";
import BinaryTrailCursor from "./components/cursor/BinaryTrailCursor.jsx";

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useLayoutEffect(() => applyTheme(themes[theme]), [theme]);

  return (
    <>
      <BinaryTrailCursor
        maxDistance={40}
        particleSize={4}
        particleSpeedModifier={0.5}
        particleSpeedOffset={0.1}
        particleCreationTime={4}
      />
      <Main theme={themes[theme]} setTheme={setTheme} />
    </>
  );
}

export default App;
