import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/about";
import { Interests } from "@/components/sections/interests";
import { Qualifications } from "@/components/sections/Qualifications";
import { Arsenal } from "@/components/sections/arsenal";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Footer } from "@/components/sections/footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { Dock } from "@/components/ui/Dock";
import { ContactPortal } from "@/components/ui/ContactPortal";

export default function Home() {
  return (
    <main className="min-h-screen relative z-10 text-foreground p-4 md:p-8 lg:p-12 flex flex-col items-center selection:bg-white/20 transition-colors duration-500">
      <div className="w-full max-w-6xl flex flex-col gap-12 pb-32">

        {/* Top Section */}
        <div id="hero" className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 md:auto-rows-[220px]">
          <Hero />
          <About />
        </div>

        {/* Technical Arsenal */}
        <div id="arsenal">
          <Arsenal />
        </div>
        
        {/* Professional Experience */}
        <div id="experience">
          <Experience />
        </div>

        {/* Credentials & Education */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
          <Qualifications />
        </div>

        {/* Footer Row (Projects) */}
        <div id="projects">
          <Projects />
        </div>

        {/* Life Beyond Code */}
        <div id="interests">
          <Interests />
        </div>

        {/* Contact Portal */}
        <ContactPortal />

        <Footer />
        
        <ThemeToggle />
      </div>

      <Dock />
    </main>
  );
}
