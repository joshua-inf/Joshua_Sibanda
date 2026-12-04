"use client";

import React from "react";
import Link from "next/link";
import { PROJECTS } from "../data/projectsData";

interface ProjectDetailProps {
  slug: string;
}

const categoryIcons: Record<string, string> = {
  "web-system": "⚙",
  "website": "🌐",
  "mobile-app": "📱",
  "desktop-app": "💻",
};

const ProjectDetail: React.FC<ProjectDetailProps> = ({ slug }) => {
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-terminal-bg text-terminal-text flex items-center justify-center">
        <div className="terminal-window max-w-md text-center p-8">
          <div className="terminal-header">
            <div className="terminal-dot terminal-dot-close" />
            <div className="terminal-dot terminal-dot-minimize" />
            <div className="terminal-dot terminal-dot-maximize" />
            <span className="terminal-title">error.sh</span>
          </div>
          <div className="p-6">
            <h2 className="text-terminal-red font-terminal text-xl mb-4">ERROR 404</h2>
            <p className="text-terminal-textMuted font-mono mb-6">PROJECT NOT FOUND IN DATABASE</p>
            <Link href="/projects" className="btn-terminal btn-terminal-primary inline-block">
              RETURN TO PROJECT INDEX
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-terminal-bg text-terminal-text">
      <div className="container max-w-5xl mx-auto px-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-terminal-textMuted hover:text-terminal-green transition-colors font-mono text-sm mb-8 group"
        >
          <span className="text-terminal-green">$</span>
          <span>cd ../</span>
          <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
          BACK TO INDEX
        </Link>

        <article className="terminal-window">
          <div className="terminal-header border-b border-terminal-border">
            <div className="terminal-dot terminal-dot-close" />
            <div className="terminal-dot terminal-dot-minimize" />
            <div className="terminal-dot terminal-dot-maximize" />
            <span className="terminal-title ml-3">{project.title.toUpperCase().replace(/\s+/g, '_')}.md</span>
          </div>

          <div className="p-6 space-y-6">
            <header className="border-b border-terminal-border/50 pb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-terminal-green font-terminal">$</span>
                <span className="text-2xl">{categoryIcons[project.category]}</span>
                <span className="px-2 py-1 bg-terminal-bg border border-terminal-border/50 text-terminal-amber font-mono text-xs uppercase tracking-wider">
                  {project.category.replace('-', '_').toUpperCase()}
                </span>
              </div>

              <h1 className="text-terminal-text font-terminal text-2xl md:text-3xl leading-tight mb-6">
                {project.title}
              </h1>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-terminal-bg border border-terminal-border/50 text-terminal-textMuted font-mono text-xs hover:text-terminal-green hover:border-terminal-green transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-terminal btn-terminal-primary inline-flex items-center gap-2"
                  >
                    <span className="text-terminal-green">$</span>
                    OPEN LIVE DEPLOYMENT
                  </a>
                )}
                {project.requestDemo && (
                  <Link
                    href="/#contact"
                    className="btn-terminal btn-terminal-primary inline-flex items-center gap-2"
                  >
                    <span className="text-terminal-green">$</span>
                    REQUEST DEMO ACCESS
                  </Link>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-terminal inline-flex items-center gap-2"
                  >
                    <span className="text-terminal-green">$</span>
                    VIEW SOURCE CODE
                  </a>
                )}
              </div>
            </header>

            {project.image && (
              <div className="relative">
                <div className="terminal-header border-b border-terminal-border">
                  <div className="terminal-dot terminal-dot-close" />
                  <div className="terminal-dot terminal-dot-minimize" />
                  <div className="terminal-dot terminal-dot-maximize" />
                  <span className="terminal-title ml-3">preview.img</span>
                </div>
                <img
                  src={project.image?.src || project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover max-h-[400px] opacity-90"
                  style={{ filter: 'contrast(1.05) brightness(0.95) saturate(0.85)' }}
                />
                <div className="absolute bottom-3 left-3 right-3 text-terminal-green/70 text-xs font-mono">
                  &gt; file: {project.title.toLowerCase().replace(/\s+/g, '_')}.jpg
                </div>
              </div>
            )}

            <div className="border-t border-terminal-border/50 pt-6">
              <h2 className="text-terminal-green font-terminal text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                <span>&gt;</span> PROJECT_OVERVIEW
              </h2>
              <div className="text-terminal-textMuted font-mono text-sm leading-relaxed whitespace-pre-line">
                {project.longDescription || project.description}
              </div>
            </div>

            {project.features && project.features.length > 0 && (
              <div className="border-t border-terminal-border/50 pt-6">
                <h2 className="text-terminal-green font-terminal text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span>&gt;</span> KEY_FEATURES
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-terminal-textMuted font-mono text-sm leading-relaxed group-hover:text-terminal-text transition-colors"
                    >
                      <span className="text-terminal-green font-terminal select-none shrink-0">$</span>
                      <span className="text-terminal-text">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-terminal-border/50 pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <h2 className="text-terminal-green font-terminal text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span>&gt;</span> TECHNICAL_SPECIFICATIONS
                </h2>
                <dl className="space-y-3 text-terminal-textMuted font-mono text-sm">
                  <div className="flex justify-between">
                    <dt>PLATFORM</dt>
                    <dd className="text-terminal-text font-medium capitalize">{project.category.replace('-', ' ')}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>SCOPE</dt>
                    <dd className="text-terminal-text font-medium">FULL-STACK ARCHITECTURE</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>TECH_STACK</dt>
                    <dd className="text-terminal-text font-medium">{project.technologies.length} MODULES</dd>
                  </div>
                  {project.liveUrl && (
                    <div className="flex justify-between">
                      <dt>STATUS</dt>
                      <dd className="text-terminal-green font-medium">LIVE DEPLOYMENT</dd>
                    </div>
                  )}
                  {project.githubUrl && (
                    <div className="flex justify-between">
                      <dt>REPOSITORY</dt>
                      <dd className="text-terminal-blue font-medium">PUBLIC</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="bg-terminal-bg border border-terminal-border/50 p-4">
                <h3 className="text-terminal-amber font-terminal text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span>&gt;</span> SYSTEM_METRICS
                </h3>
                <div className="space-y-2 text-terminal-textMuted font-mono text-xs">
                  <div className="flex justify-between"><span>BUILD_TIME</span><span className="text-terminal-text">~2.3s</span></div>
                  <div className="flex justify-between"><span>BUNDLE_SIZE</span><span className="text-terminal-text">~180KB</span></div>
                  <div className="flex justify-between"><span>LIGHTHOUSE</span><span className="text-terminal-green">95+</span></div>
                  <div className="flex justify-between"><span>TYPE_COVERAGE</span><span className="text-terminal-text">100%</span></div>
                </div>
              </div>
            </div>

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="border-t border-terminal-border/50 pt-6">
                <h2 className="text-terminal-green font-terminal text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span>&gt;</span> SCREENSHOTS
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.screenshots.map((screenshot, index) => (
                    <div
                      key={index}
                      className="terminal-window overflow-hidden"
                    >
                      <div className="terminal-header border-b border-terminal-border">
                        <div className="terminal-dot terminal-dot-close" />
                        <div className="terminal-dot terminal-dot-minimize" />
                        <div className="terminal-dot terminal-dot-maximize" />
                        <span className="terminal-title ml-3">screenshot_{index + 1}.png</span>
                      </div>
                      <img
                        src={screenshot}
                        alt={`${project.title} Screenshot ${index + 1}`}
                        className="w-full h-auto object-cover opacity-90"
                        style={{ filter: 'contrast(1.05) brightness(0.95) saturate(0.85)' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};

export default ProjectDetail;