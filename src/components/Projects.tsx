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

const formatDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const Projects: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 relative" aria-labelledby="projects-heading">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <div className="mb-6 md:mb-0">
            <p className="section-subheader">$ ls -la ./projects/featured/</p>
            <h2 id="projects-heading" className="section-header">FEATURED PROJECTS</h2>
            <p className="text-terminal-textMuted font-mono text-sm">
              A selection of recent applications and system designs.
            </p>
          </div>
          <Link
            href="/projects"
            className="btn-terminal self-start"
          >
            ls ./projects/
          </Link>
        </div>

        <div className="terminal-window overflow-hidden">
          <div className="terminal-header border-b border-terminal-border px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="terminal-dot terminal-dot-close" />
              <div className="terminal-dot terminal-dot-minimize" />
              <div className="terminal-dot terminal-dot-maximize" />
            </div>
            <span className="terminal-title ml-3">featured/ — directory listing</span>
            <div className="ml-auto flex items-center gap-4 text-terminal-textMuted text-xs font-mono">
              <span>3 entries</span>
              <span className="text-terminal-green">● ONLINE</span>
            </div>
          </div>

          <div className="p-4 font-mono text-sm">
            <div className="grid grid-cols-[auto_auto_1fr_auto_auto] gap-3 px-2 py-2 text-terminal-textMuted border-b border-terminal-border/50 uppercase tracking-wider text-xs">
              <span className="w-8">PERMS</span>
              <span className="w-10">SIZE</span>
              <span>NAME</span>
              <span className="w-24">MODIFIED</span>
              <span className="w-20">ACTIONS</span>
            </div>

            <div className="divide-y divide-terminal-border/50">
              {featuredProjects.map((project) => {
                // Generate stable random size based on project ID to avoid re-render issues
                const size = (project.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 50) + 10;
                return (
                  <div
                    key={project.id}
                    className={`group transition-colors duration-150 ${expandedProject === project.id ? 'bg-terminal-bg/50' : ''}`}
                    onMouseEnter={() => setExpandedProject(project.id)}
                    onMouseLeave={() => setExpandedProject(null)}
                  >
                    <div className="grid grid-cols-[auto_auto_1fr_auto_auto] gap-3 px-2 py-3 items-center">
                      <span className="text-terminal-green w-8 font-terminal">
                        drwxr-xr-x
                      </span>
                      <span className="text-terminal-textMuted w-10 font-mono">
                        {size}MB
                      </span>
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-2xl">{categoryIcons[project.category]}</span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-terminal-blue hover:text-terminal-blueBright transition-colors font-terminal truncate group-hover:underline"
                        >
                          {project.title.toUpperCase().replace(/\s+/g, '_')}
                        </Link>
                        <span className="text-terminal-borderBright text-xs px-1.5 py-0.5 border border-terminal-border/50">
                          {project.category.replace('-', '_').toUpperCase()}
                        </span>
                      </div>
                      <span className="text-terminal-textMuted w-24 font-mono text-xs">
                        {formatDate()}
                      </span>
                      <div className="flex items-center gap-2 w-20 justify-end">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-terminal-textMuted hover:text-terminal-green transition-colors font-terminal text-xs opacity-0 group-hover:opacity-100"
                        >
                          cat README
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-terminal-textMuted hover:text-terminal-cyan transition-colors font-terminal text-xs opacity-0 group-hover:opacity-100"
                          >
                            open LIVE
                          </a>
                        )}
                      </div>
                    </div>

                    {expandedProject === project.id && (
                      <div className="ml-13 mt-2 pb-3 border-l border-terminal-green/30 pl-3 animate-fade-in">
                        <div className="text-terminal-textMuted text-xs leading-relaxed mb-2">
                          {project.description}
                        </div>
                        <div className="flex flex-wrap gap-1 text-xs">
                          {project.technologies.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="px-1.5 py-0.5 bg-terminal-bg border border-terminal-border/50 text-terminal-textMuted hover:text-terminal-green hover:border-terminal-green transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 6 && (
                            <span className="px-1.5 py-0.5 bg-terminal-bg border border-terminal-border/50 text-terminal-textMuted">
                              +{project.technologies.length - 6}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.2s ease-out;
          }
        `}</style>
      </div>
    </section>
  );
};

export default Projects;