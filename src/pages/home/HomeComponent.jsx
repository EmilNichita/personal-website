import React from "react";
import Greeting from "../../containers/greeting/Greeting";
import Skills from "../../containers/skills/Skills";

function Home(props) {
  return (
    <div>
      <Greeting theme={props.theme} />
      <Skills theme={props.theme} />
    </div>
  );
}

export default Home;
