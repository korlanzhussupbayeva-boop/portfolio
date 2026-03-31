import { BackgroundPattern } from "./components/BackgroundPattern";
import { Hero } from "./components/Hero";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Volunteerism } from "./components/Volunteerism";
import { Insights } from "./components/Insights";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-transparent">
      <BackgroundPattern />
      <Hero />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <Insights />
      <Volunteerism />
      <Contact />
      <Footer />
    </div>
  );
}