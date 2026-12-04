import React from "react";
import Link from "next/link";
import { PROJECTS } from "../data/projectsData";

const Projects: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section id="projects" className="py-24 bg-stone-50 dark:bg-stone-950 text-ink-900 dark:text-stone-100 transition-colors duration-300">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16">
          <div>
            <p className="text-sm font-body font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-4">
              Selected Work
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-3">
              Featured Projects
            </h2>
            <p className="text-ink-500 dark:text-ink-200 font-body">
              A selection of recent applications and system designs.
            </p>
          </div>
          <Link
            href="/projects"
            className="mt-4 md:mt-0 px-5 py-2.5 border border-stone-300 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 text-ink-900 dark:text-stone-100 rounded-lg transition-all font-body font-medium text-sm text-center"
          >
            View Project Directory
          </Link>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-stone-800 border-t border-stone-200 dark:border-stone-800">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 items-center group"
            >
              <div className="md:col-span-2">
                <span className="text-xs font-body font-medium uppercase tracking-wider text-ink-200 dark:text-ink-100">
                  {project.category.replace("-", " ")}
                </span>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-2xl font-heading font-medium text-ink-900 dark:text-stone-50 group-hover:text-ink-500 dark:group-hover:text-ink-200 transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
              </div>
              <div className="md:col-span-3 hidden lg:block">
                <p className="text-ink-500 dark:text-ink-200 text-sm font-body line-clamp-2">
                  {project.description}
                </p>
              </div>
              <div className="md:col-span-1 flex justify-end">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-ink-900 dark:text-stone-100 hover:text-ink-500 dark:hover:text-ink-200 transition-colors font-body text-sm"
                >
                  View →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;