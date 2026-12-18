import { About } from "./components/About";
import { ArchiveWork } from "./components/ArchiveWork";
import { BuildLog } from "./components/BuildLog";
import { Contact } from "./components/Contact";
import { Credentials } from "./components/Credentials";
import { FeaturedWork } from "./components/FeaturedWork";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { ScrollProgress } from "./components/ScrollProgress";
import { Services } from "./components/Services";
import { Skills } from "./components/Skills";
import { Ticker } from "./components/Ticker";
import { useMarqueePause } from "./hooks/useMarqueePause";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();
  useMarqueePause();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Intro />
      <ScrollProgress />
      <Ticker />
      <Header />
      <main id="main">
        <Hero />
        <FeaturedWork />
        <ArchiveWork />
        <Services />
        <Skills />
        <About />
        <BuildLog />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
