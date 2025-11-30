import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import "./App.css";

const AboutMe = lazy(() => import("./components/AboutMe"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <div className="App">
      <Navbar />
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <AboutMe />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>
    </div>
  );
}

export default App;
