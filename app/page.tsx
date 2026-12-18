import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { TerminalPane } from "@/components/terminal-pane";
import { BuildLog } from "@/components/build-log";
import { WorkSection } from "@/components/work-section";
import { StackPane } from "@/components/stack-pane";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6">
        <HeroSection />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <TerminalPane />
          <BuildLog />
          <WorkSection />
          <StackPane />
          <AboutSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
