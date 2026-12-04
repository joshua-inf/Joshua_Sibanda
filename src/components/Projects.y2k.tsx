"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS } from "../data/projectsData";

const categoryIcons: Record<string, string> = {
  "web-system": "⚙",
  "website": "🌐",
  "mobile-app": "📱",
  "desktop-app": "💻",
};

const Projects: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <section id="projects" className="scroll-mt-28 py-20 relative" aria-labelledby="projects-heading">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
          <div>
            <p className="y2k-subheader">C:\JOSHUA\MY_PROJECTS\FEATURED</p>
            <h2 id="projects-heading" className="y2k-section-header">FEATURED PROJECTS</h2>
            <p className="text-y2k-text font-y2k text-sm">
              A selection of recent applications and system designs.
            </p>
          </div>
          <Link
            href="/projects"
            className="y2k-btn y2k-btn-outline self-start font-bold"
          >
            OPEN ALL PROJECTS →
          </Link>
        </div>

        <div className="y2k-window overflow-hidden">
          <div className="y2k-header border-b-4 border-y2k-borderDark px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="y2k-button y2k-button-close" />
              <div className="y2k-button y2k-button-minimize" />
              <div className="y2k-button y2k-button-maximize" />
            </div>
            <span className="y2k-title ml-3">MY COMPUTER — FEATURED PROJECTS</span>
            <div className="ml-auto flex items-center gap-3 text-white text-xs font-mono font-bold">
              <span>{featuredProjects.length} objects</span>
              <span className="px-2 py-0.5 bg-y2k-text text-y2k-limeBright border border-white/60">● READY</span>
            </div>
          </div>

          <div className="px-4 py-2 bg-y2k-bgSecondary border-b-2 border-y2k-border flex items-center gap-2 text-xs font-mono text-y2k-text">
            <span className="font-bold text-y2k-pinkDark">ADDRESS:</span>
            <span className="flex-1 bg-white border-2 border-y2k-border px-2 py-1 truncate">
              C:\Users\Joshua\Projects\Featured\
            </span>
          </div>

          <div className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => {
              const isSelected = selectedProject === project.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setSelectedProject(project.id)}
                  onMouseLeave={() => setSelectedProject(null)}
                  className={`flex flex-col justify-between bg-white border-4 p-5 transition-all duration-150 ${
                    isSelected
                      ? "border-y2k-pinkDark -translate-x-0.5 -translate-y-0.5 shadow-y2k"
                      : "border-y2k-border shadow-y2k-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="w-12 h-12 bg-y2k-bgSecondary border-2 border-y2k-border flex items-center justify-center text-2xl shadow-y2k-sm">
                        {categoryIcons[project.category] || "📁"}
                      </div>
                      <span
                        className={`px-2 py-0.5 font-pixel text-[10px] border-2 ${
                          idx === 0
                            ? "bg-y2k-pink text-white border-y2k-pinkDark"
                            : "bg-y2k-cyan text-y2k-text border-y2k-cyanDark"
                        }`}
                      >
                        {idx === 0 ? "★ HOT!" : "NEW!"}
                      </span>
                    </div>

                    <div className="mb-2">
                      <span className="inline-block text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 bg-y2k-bgSecondary border border-y2k-border text-y2k-pinkDark mb-2">
                        {project.category.replace("-", " ")}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="block text-y2k-text hover:text-y2k-pinkDark transition-colors font-pixel text-sm leading-snug"
                      >
                        {project.title}
                      </Link>
                    </div>

                    <p className="text-y2k-textMuted font-mono text-xs leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-y2k-bg border border-y2k-border text-y2k-text font-mono text-[11px] font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-0.5 bg-y2k-bg border border-y2k-border text-y2k-pinkDark font-mono text-[11px] font-bold">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t-2 border-y2k-border flex items-center justify-between gap-2 text-xs font-mono font-bold">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-y2k-blueDark hover:text-y2k-pinkDark hover:underline transition-colors"
                    >
                      OPEN README →
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 bg-y2k-lime text-y2k-text border-2 border-y2k-limeDark hover:bg-y2k-limeBright transition-colors"
                      >
                        LIVE ↗
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;