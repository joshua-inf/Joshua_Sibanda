"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { PROJECTS } from "../data/projectsData";

const ProjectList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { label: "All", value: "All" },
    { label: "Websites", value: "website" },
    { label: "Web-Based Systems", value: "web-system" },
    { label: "Mobile Apps", value: "mobile-app" },
    { label: "Desktop Apps", value: "desktop-app" },
  ];

  // Filter projects based on search query and category
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-stone-50 dark:bg-stone-950 text-ink-900 dark:text-stone-100 transition-colors duration-300">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center text-sm font-body font-medium text-ink-500 dark:text-ink-200 hover:text-ink-900 dark:hover:text-stone-50 transition-colors mb-3 group"
            >
              <span className="transform group-hover:-translate-x-1 transition-transform mr-1.5">←</span>
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-heading font-medium text-ink-900 dark:text-stone-50 transition-colors">Project Catalog</h1>
            <p className="text-ink-500 dark:text-ink-200 mt-2 transition-colors font-body">A comprehensive directory of my engineered solutions.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-between items-stretch md:items-center mb-10 pb-6 border-b border-stone-200 dark:border-stone-800 transition-colors">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 text-sm font-body font-medium rounded-lg border transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? "bg-ink-900 border-ink-900 text-white"
                    : "bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 text-ink-900 dark:text-stone-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative max-w-sm w-full">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600 rounded-lg text-sm text-ink-900 dark:text-stone-100 placeholder-ink-200 dark:placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-ink-900 dark:focus:ring-stone-300 focus:border-transparent transition-all font-body"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-200 dark:placeholder-stone-600">
              🔍
            </span>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-stone-50 dark:bg-stone-900 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-800 hover:border-ink-900 dark:hover:border-stone-300 transition-all duration-300 flex flex-col h-full group"
              >
                {project.image && (
                  <div className="h-48 overflow-hidden border-b border-stone-200 dark:border-stone-800">
                    <img
                      src={project.image?.src || project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 bg-stone-100 dark:bg-stone-800 text-ink-500 dark:text-ink-200 rounded-md text-xs font-body font-medium uppercase tracking-wider border border-stone-200 dark:border-stone-800">
                      {project.category.replace("-", " ")}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-3 hover:text-ink-500 dark:hover:text-ink-200 transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="text-ink-500 dark:text-ink-200 text-sm mb-6 leading-relaxed flex-grow line-clamp-3 font-body">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 bg-stone-100 dark:bg-stone-800 text-ink-500 dark:text-ink-200 rounded-md text-xs font-body font-medium border border-stone-200 dark:border-stone-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-stone-200 dark:border-stone-800 mt-auto">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-body font-medium text-ink-900 dark:text-stone-100 hover:text-ink-500 dark:hover:text-ink-200 transition-colors inline-flex items-center gap-1 group"
                    >
                      Explore Project Detail
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-stone-100/50 dark:bg-stone-900/20 rounded-lg border border-stone-200 dark:border-stone-800 transition-colors">
            <h3 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-300 mb-2">No projects found</h3>
            <p className="text-ink-500 dark:text-ink-500 max-w-md mx-auto font-body">
              No matching projects are available in this section. Projects will appear here as soon as they are added to the directory.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectList;
