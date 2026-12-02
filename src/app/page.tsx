import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import InteractiveCanvasBackground from "@/components/InteractiveCanvasBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import SeniorAdvantage from "@/components/SeniorAdvantage";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import GitHubSection from "@/components/GitHubSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-white text-slate-900 dark:bg-[#07080b] dark:text-[#f3f4f6] min-h-screen selection:bg-sky-500 selection:text-white dark:selection:bg-sky-400 dark:selection:text-black overflow-x-hidden w-full max-w-full transition-colors duration-300">
      {/* Scroll reading progress bar */}
      <ScrollProgress />

      {/* Inacio Nakiti style interactive ambient particle network */}
      <InteractiveCanvasBackground />

      {/* Desktop dynamic cursor follower */}
      <CustomCursor />

      {/* Sticky frosted navigation with Theme Switcher */}
      <Navbar />

      {/* Hero section with Stylized 3D Avatar & Interactive Engineering Cockpit */}
      <Hero />

      {/* Continuous Animated Tech Marquee */}
      <TechMarquee />

      {/* The Senior Engineer Advantage (Bento Comparison Grid) */}
      <SeniorAdvantage />

      {/* About & Engineering Philosophy */}
      <About />

      {/* Technical Skills matrix */}
      <Skills />

      {/* Featured Projects with Live Search & Tactile Mockups */}
      <Projects />

      {/* Live GitHub Tooling & Activity */}
      <GitHubSection />

      {/* Final Contact Section with Web3Forms Integration */}
      <Contact />

      {/* Editorial Footer */}
      <Footer />
    </main>
  );
}
