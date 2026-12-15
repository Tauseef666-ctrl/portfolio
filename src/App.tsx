import { BuildLog } from "./components/BuildLog";
import { Capabilities } from "./components/Capabilities";
import { Contact } from "./components/Contact";
import { Credentials } from "./components/Credentials";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Languages } from "./components/Languages";
import { MoreWork } from "./components/MoreWork";
import { NewWork } from "./components/NewWork";
import { SelectedWork } from "./components/SelectedWork";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <SelectedWork />
        <NewWork />
        <MoreWork />
        <Capabilities />
        <Languages />
        <BuildLog />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
