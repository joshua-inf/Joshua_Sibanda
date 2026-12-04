import React from "react";
import heroPhoto from "../../assets/PHOTO-2026-02-04-22-48-57 2.jpg";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center py-20 bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors duration-300"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-6">
              Software Engineer · Kamwala South, Lusaka, Zambia
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-medium leading-[1.05] mb-6 text-stone-900 dark:text-stone-50">
              Joshua Sibanda
            </h1>
            <h2 className="text-xl md:text-2xl font-body font-normal text-ink-500 dark:text-ink-200 mb-8">
              Information Systems Student &amp; Full-Stack Developer
            </h2>
            <p className="text-base leading-relaxed text-ink-500 dark:text-ink-200 mb-10 max-w-lg">
              Motivated Information Systems student at Copperbelt University with
              hands-on experience building scalable web and mobile systems.
              Proficient in JavaScript, Flutter, React, .NET (C#), and modern
              cloud infrastructure — passionate about applying technical skills
              and creativity to innovative software projects, with a growing
              interest in machine learning and full-stack development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-ink-900 hover:bg-ink-800 text-white font-medium text-sm transition-colors"
              >
                View Selected Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 text-ink-900 dark:text-stone-100 font-medium text-sm transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-96 md:w-80 md:h-[420px] overflow-hidden rounded-sm border border-stone-200 dark:border-stone-800">
                <img
                  src={heroPhoto.src}
                  alt="Joshua Sibanda"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-stone-200 dark:border-stone-800 rounded-sm hidden md:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;