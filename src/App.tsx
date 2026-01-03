import About from "./components/About";
import Contacts from "./components/Contacts";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Socials from "./components/Socials";

export default function App() {
  return (
    <div className=" bg-zinc-900 min-h-screen font-fira font-normal not-italic">
      <div className="max-w-4xl w-full mx-auto">
        <Socials />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contacts />
      </div>
    </div>
  );
}
