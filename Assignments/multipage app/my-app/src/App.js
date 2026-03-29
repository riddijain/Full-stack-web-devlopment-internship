import React from "react";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>My React Website 💖</h1>

      <Home />
      <About />
      <Contact />
    </div>
  );
}

export default App;