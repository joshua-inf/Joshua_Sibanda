import React from "react";
import Link from "next/link";
import { PROJECTS } from "../data/projectsData";

interface ProjectDetailProps {
  slug: string;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ slug }) => {
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-stone-50 dark:bg-stone-950 text-ink-900 dark:text-stone-100 flex items-center justify-center transition-colors duration-300">
        <div className="text-center">
          <h2 className="text-2xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-4">Project Not Found</h2>
          <Link
            href="/projects"
            className="px-5 py-2.5 bg-ink-900 hover:bg-ink-800 text-white rounded-lg font-body font-medium transition-all"
          >
            Back to Project Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-stone-50 dark:bg-stone-950 text-ink-900 dark:text-stone-100 transition-colors duration-300">
      <div className="container max-w-4xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center text-sm font-body font-medium text-ink-500 dark:text-ink-200 hover:text-ink-900 dark:hover:text-stone-50 transition-colors mb-8 group"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform mr-1.5">←</span>
          Back to Projects Catalog
        </Link>

        <header className="mb-10 pb-8 border-b border-stone-200 dark:border-stone-800 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-stone-100 dark:bg-stone-800 text-ink-500 dark:text-ink-200 rounded-md text-xs font-body font-medium uppercase tracking-wider border border-stone-200 dark:border-stone-800">
              {project.category.replace("-", " ")}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-heading font-medium leading-tight mb-6 text-ink-900 dark:text-stone-50 transition-colors">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-stone-100 dark:bg-stone-800 text-ink-500 dark:text-ink-200 rounded-md text-xs font-body font-medium border border-stone-200 dark:border-stone-800 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-ink-900 hover:bg-ink-800 text-white rounded-lg transition-all font-body font-medium text-sm inline-flex items-center gap-2"
              >
                Visit Live Site
              </a>
            )}
            {project.requestDemo && (
              <Link
                href="/#contact"
                className="px-5 py-2.5 bg-ink-900 hover:bg-ink-800 text-white rounded-lg transition-all font-body font-medium text-sm inline-flex items-center gap-2"
              >
                Request a Demo
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 border border-stone-300 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 text-ink-900 dark:text-stone-100 rounded-lg transition-all font-body font-medium text-sm inline-flex items-center gap-2"
              >
                View Source Code
              </a>
            )}
          </div>
        </header>

        {project.image && (
          <div className="mb-10 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-800">
            <img
              src={project.image?.src || project.image}
              alt={project.title}
              className="w-full h-auto object-cover object-top max-h-[450px]"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-4">Project Overview</h2>
              <p className="text-ink-500 dark:text-ink-200 leading-relaxed text-lg whitespace-pre-line font-body">
                {project.longDescription || project.description}
              </p>
            </div>

            {project.features && project.features.length > 0 && (
              <div>
                <h2 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-4">Key Features & Milestones</h2>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex gap-3 text-ink-500 dark:text-ink-200 leading-relaxed font-body">
                      <span className="text-ink-900 dark:text-stone-100 font-medium select-none">—</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-stone-50 dark:bg-stone-900 p-6 rounded-lg border border-stone-200 dark:border-stone-800 h-fit space-y-6">
            <div>
              <h3 className="text-xs font-body font-medium text-ink-200 dark:text-ink-100 uppercase tracking-wider mb-2">Platform</h3>
              <p className="text-ink-900 dark:text-stone-100 font-body font-medium capitalize">{project.category.replace("-", " ")}</p>
            </div>
            <div>
              <h3 className="text-xs font-body font-medium text-ink-200 dark:text-ink-100 uppercase tracking-wider mb-2">Scope</h3>
              <p className="text-ink-900 dark:text-stone-100 font-body font-medium">Design, Frontend, Backend & Database Architecture</p>
            </div>
          </div>
        </div>

        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-16 pt-10 border-t border-stone-200 dark:border-stone-800 transition-colors">
            <h2 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-6">Screenshots & Walkthrough</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.screenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className="rounded-lg overflow-hidden border border-stone-200 dark:border-stone-800"
                >
                  <img
                    src={screenshot}
                    alt={`${project.title} Screenshot ${index + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;