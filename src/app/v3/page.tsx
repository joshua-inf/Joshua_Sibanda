import React from "react";
import Hero from "../../components/Hero/Hero.synthwave";
import Skills from "../../components/Skills.synthwave";
import Projects from "../../components/Projects.synthwave";
import BlogSection from "../../components/BlogSection.synthwave";
import Interests from "../../components/Interests.synthwave";
import Contact from "../../components/Contact.synthwave";

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Projects />
      <BlogSection />
      <Interests />
      <Contact />
    </>
  );
}