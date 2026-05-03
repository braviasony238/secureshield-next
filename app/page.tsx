"use client";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Proof from "../components/Proof";
import Timeline from "../components/Timeline";
import Roadmap from "../components/Roadmap";
import Testimonials from "../components/Testimonials";
import Why from "../components/Why";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import useFadeIn from "../components/useFadeIn";

export default function Home() {

  useFadeIn();

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Proof />
        <Timeline />
        <Roadmap />
        <Testimonials />
        <Why />
        <CTA />
        <Contact />
        <Footer />
      </main>
    </>
  );
}