import { Cursor } from "@/components/cursor";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { DesignWork } from "@/components/design-work";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { BackgroundEffects } from "@/components/background-effects";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-primary/30">
      {/* Continuous Global Background */}
      <div className="fixed inset-0 z-[-2] bg-white dark:bg-[#0a0a0a]">
        {/* Subtle gradient mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent dark:from-primary/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent dark:from-blue-500/5" />
        {/* Noise texture for premium feel */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        />
      </div>

      <BackgroundEffects />
      <Cursor />
      <Header />
      
      <div className="flex flex-col gap-0">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <DesignWork />
        <Contact />
      </div>
      
      <Footer />
      <ScrollToTop />
    </main>
  );
}
