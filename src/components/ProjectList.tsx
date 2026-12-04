"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { PROJECTS } from "../data/projectsData";

const categoryIcons: Record<string, string> = {
  "web-system": "⚙",
  "website": "🌐",
  "mobile-app": "📱",
  "desktop-app": "💻",
};

const ProjectList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    { label: "ALL", value: "ALL" },
    { label: "WEBSITES", value: "WEBSITE" },
    { label: "WEB SYSTEMS", value: "WEB_SYSTEM" },
    { label: "MOBILE APPS", value: "MOBILE_APP" },
    { label: "DESKTOP APPS", value: "DESKTOP_APP" },
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "ALL" || project.category.toUpperCase() === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-terminal-bg text-terminal-text">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-1 text-terminal-textMuted hover:text-terminal-green transition-colors font-mono text-sm mb-3 group"
            >
              <span className="text-terminal-green">$</span>
              <span>cd ../</span>
              <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
              RETURN TO HOME
            </Link>
            <h1 className="section-header">PROJECT CATALOG</h1>
            <p className="text-terminal-textMuted font-mono text-sm mt-2">
              A comprehensive directory of engineered solutions.
            </p>
          </div>
        </div>

        <div className="terminal-window mb-8">
          <div className="terminal-header border-b border-terminal-border">
            <div className="terminal-dot terminal-dot-close" />
            <div className="terminal-dot terminal-dot-minimize" />
            <div className="terminal-dot terminal-dot-maximize" />
            <span className="terminal-title ml-3">filter.sh — query parameters</span>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="label-terminal">CATEGORY FILTER</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`btn-terminal text-sm px-3 py-1.5 ${
                      selectedCategory === cat.value
                        ? 'btn-terminal-primary'
                        : ''
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label-terminal">SEARCH QUERY</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="grep -r 'query' ./projects/"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-terminal pl-10 pr-4"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-green font-terminal">
                  $
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-terminal-textMuted font-mono text-xs pt-2 border-t border-terminal-border/50">
              <span>SHOWING {filteredProjects.length} OF {PROJECTS.length} ENTRIES</span>
              <span className="text-terminal-green">● INDEXED</span>
            </div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="card-terminal group flex flex-col h-full"
              >
                {project.image && (
                  <div className="relative mb-4 overflow-hidden border border-terminal-border/50">
                    <img
                      src={project.image?.src || project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-500"
                      style={{ filter: 'contrast(1.05) brightness(0.9) saturate(0.8)' }}
                    />
                    <div className="absolute top-2 left-2">
                      <span className="px-1.5 py-0.5 bg-terminal-bg/90 border border-terminal-border/50 text-terminal-amber font-mono text-xs uppercase tracking-wider backdrop-blur-sm">
                        {project.category.replace('-', '_').toUpperCase()}
                      </span>
                    </div>
                    <div className="absolute bottom-2 right-2 text-terminal-green/70 text-xs font-mono">
                      {categoryIcons[project.category]}
                    </div>
                  </div>
                )}

                <div className="flex flex-col flex-grow">
                  <h3 className="text-terminal-text font-terminal text-lg uppercase tracking-wider mb-3 group-hover:text-terminal-green transition-colors">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-terminal-textMuted font-mono text-sm leading-relaxed flex-grow mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 5).map((tech, index) => (
                      <span
                        key={index}
                        className="px-1.5 py-0.5 bg-terminal-bg border border-terminal-border/50 text-terminal-textMuted font-mono text-xs hover:text-terminal-green hover:border-terminal-green transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-1.5 py-0.5 bg-terminal-bg border border-terminal-border/50 text-terminal-textMuted font-mono text-xs">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-terminal-border/50">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn-terminal w-full text-center group-hover:btn-terminal-primary transition-colors"
                    >
                      <span className="text-terminal-green">$</span> INSPECT DETAILS
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card-terminal text-center py-16">
            <div className="text-terminal-red font-terminal text-2xl mb-4">NO MATCHES FOUND</div>
            <p className="text-terminal-textMuted font-mono text-sm max-w-md mx-auto">
              Query returned zero results. Adjust search parameters or filter criteria.
            </p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("ALL"); }}
              className="btn-terminal mt-6 inline-block"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectList;