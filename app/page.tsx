import AiWorkflow from "@/components/AiWorkflow";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { Certs, Footer, Journey, Speaking, Toolbox, Writing } from "@/components/Sections";
import Terminal from "@/components/Terminal";
import TourBot from "@/components/TourBot";
import Work, { Stats } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main className="page">
        <Hero />
        <Stats />
        <Work />
        <Toolbox />
        <AiWorkflow />
        <Speaking />
        <Certs />
        <Journey />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <Terminal />
      <TourBot />
      <Reveal />
    </>
  );
}
