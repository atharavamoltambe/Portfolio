import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Hero from "./sections/Hero";
import Music from "./sections/Music";
import Projects from "./sections/Projects";
import TechStack from "./sections/TechStack";

export default function App() {
  return (
    <div className="min-h-screen bg-[#06101F] text-[#EAF0FA]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Education />
        <Music />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
