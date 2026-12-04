import React from "react";
import Hero from "../../components/Hero/Hero.y2k";
import Skills from "../../components/Skills.y2k";
import Projects from "../../components/Projects.y2k";
import BlogSection from "../../components/BlogSection.y2k";
import Interests from "../../components/Interests.y2k";
import Contact from "../../components/Contact.y2k";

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