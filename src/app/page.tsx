import React from "react";
import Hero from "../components/Hero/Hero.v1";
import Skills from "../components/Skills.v1";
import Projects from "../components/Projects.v1";
import BlogSection from "../components/BlogSection.v1";
import Interests from "../components/Interests.v1";
import Contact from "../components/Contact.v1";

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
