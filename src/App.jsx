import { useState } from "react";
import "./App.css";
import About from "./components/About";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";


const App = () => {
  const [mode, setmode] = useState("light");

  const [alert , setalert] = useState(null);

  const showalert = (message, type) => {
  setalert({
    msg: message,
    type: type,
  });

  setTimeout(() => {
    setalert(null);
  }, 3500);
};


  const toggelMode = () => {
    if (mode === "light") {
      setmode("dark");
      document.body.style.backgroundColor = "black";
      showalert("dark mode has been enabled","success")
    } else {
      setmode("light");
      document.body.style.backgroundColor = "gray";
      showalert("light mode has been enabled","success")
    }
  };
  return (
    <>
      <Navbar
        title="vandu"
        aboutext="about us"
        homes="HomeInfo"
        Contact="contact us"
        mode={mode}
        toggelmode={toggelMode}
      />
      <Alert alert={alert}/>

      <div className="container">
        <TextForm heading="Enter a text to analyze below" />
        <About />
      </div>
    </>
  );
};

export default App;
