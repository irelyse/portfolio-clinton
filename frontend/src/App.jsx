import Hero from "./components/Hero";
import Projects from "./components/Projects";
import EducationSkills from "./components/EducationSkills";
import WorkProcess from "./components/WorkProcess";
import Quote from "./components/Quote";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="page-theme min-h-screen">
      <div className="theme-glow pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
        <Hero />
        <Projects />

        <section className="py-20 md:py-28 border-b border-base-border">
          <div className="section-container grid lg:grid-cols-[1fr_1fr_0.85fr] gap-12">
            <EducationSkills />
            <WorkProcess />
            <Quote />
          </div>
        </section>

        <Reviews />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

export default App;
