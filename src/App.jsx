import Sidebar from "./components/Sidebar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Writing from "./components/Writing.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <div className="layout">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Sidebar />
      <main className="main" id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Writing />
        <Contact />
      </main>
    </div>
  );
}
