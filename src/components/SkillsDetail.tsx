"use client";

import React from "react";
import Link from "next/link";

interface SkillNarrative {
  name: string;
  description: string;
  projects: { title: string; slug: string }[];
}

interface SkillCategory {
  title: string;
  description: string;
  skills: SkillNarrative[];
}

const SKILLS_DATA: SkillCategory[] = [
  {
    title: "FRONTEND ENGINEERING",
    description: "Building responsive, highly interactive, and fast user interfaces using modern frameworks, semantic markup, and optimized rendering strategies.",
    skills: [
      {
        name: "NEXT.JS & REACT",
        description: "Expertise in Next.js (App Router, Server-Side Rendering, Static Site Generation) and React 18/19. Focuses on performance optimization, bundle size reduction, client-side routing, and standalone production compilations.",
        projects: [
          { title: "TryBae Business Dashboard", slug: "trybae-business-dashboard" },
          { title: "inXource Payments Storefront", slug: "inxource-payments-storefront" },
          { title: "Inxource Marketing Website", slug: "inxource-marketing-website" },
          { title: "Drive Metrics Fleet Ecosystem", slug: "drive-metrics-fleet-ecosystem" },
          { title: "TechRoots Zambia Corporate Website", slug: "techroots-zambia-corporate-website" },
          { title: "Fivesphere Multi Trade Website", slug: "fivesphere-multi-trade-website" },
          { title: "Apparel Management System", slug: "apparel-management-system" }
        ]
      },
      {
        name: "REACT (VITE & ROUTER)",
        description: "Experienced in constructing high-performance single page applications (SPAs) with Vite, React Router, Wouter, and state managers like TanStack Query for seamless server synchronization.",
        projects: [
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" },
          { title: "Namar Technologies Corporate Website", slug: "namar-technologies-corporate-website" },
          { title: "Transformative Healing Clinic Website", slug: "transformative-healing-clinic-website" }
        ]
      },
      {
        name: "TAILWIND CSS",
        description: "Proficient in utility-first responsive styling utilizing custom design tokens, theme configurations, and fluid flex/grid structures. Incorporates Tailwind v3 and v4 to achieve minimal, sleek corporate layouts.",
        projects: [
          { title: "TryBae Business Dashboard", slug: "trybae-business-dashboard" },
          { title: "inXource Payments Storefront", slug: "inxource-payments-storefront" },
          { title: "Drive Metrics Fleet Ecosystem", slug: "drive-metrics-fleet-ecosystem" },
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" },
          { title: "TechRoots Zambia Corporate Website", slug: "techroots-zambia-corporate-website" },
          { title: "Transformative Healing Clinic Website", slug: "transformative-healing-clinic-website" },
          { title: "Fivesphere Multi Trade Website", slug: "fivesphere-multi-trade-website" },
          { title: "Apparel Management System", slug: "apparel-management-system" }
        ]
      },
      {
        name: "FRAMER MOTION & ANIMATE.CSS",
        description: "Utilizes declarative animation libraries to implement subtle micro-animations, layout transitions, modal animations, and multi-step custom sliders without compromising accessibility or rendering speed.",
        projects: [
          { title: "inXource Payments Storefront", slug: "inxource-payments-storefront" },
          { title: "Inxource Marketing Website", slug: "inxource-marketing-website" },
          { title: "Namar Technologies Corporate Website", slug: "namar-technologies-corporate-website" },
          { title: "Transformative Healing Clinic Website", slug: "transformative-healing-clinic-website" },
          { title: "Fivesphere Multi Trade Website", slug: "fivesphere-multi-trade-website" }
        ]
      }
    ]
  },
  {
    title: "BACKEND & SYSTEM DESIGN",
    description: "Designing secure, structured, and resilient servers, RESTful APIs, and access control schemas capable of handling heavy concurrent operations.",
    skills: [
      {
        name: "NODE.JS & EXPRESS",
        description: "Developing robust server-side runtimes, custom middleware pipelines, authentication gates, and API specifications matching OpenAPI standards.",
        projects: [
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" }
        ]
      },
      {
        name: "PYTHON (FASTAPI & FLASK)",
        description: "Constructing high-performance web APIs and lightweight backend microservices tailored for quick data validation, service calls, and background automation.",
        projects: []
      },
      {
        name: ".NET BLAZOR",
        description: "Leveraging C# and .NET configurations for enterprise application layouts, incorporating strong static typing, server-side execution, and secure component models.",
        projects: []
      },
      {
        name: "APIS & INTEGRATIONS",
        description: "Experienced in third-party API configurations including payment aggregators (Lenco Payments for cards and Mobile Money), email providers (Nodemailer, Mailtrap), client leads forms (EmailJS), and AI services (Groq Llama-3 integrations for automated screenings).",
        projects: [
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" },
          { title: "Namar Technologies Corporate Website", slug: "namar-technologies-corporate-website" },
          { title: "Transformative Healing Clinic Website", slug: "transformative-healing-clinic-website" }
        ]
      }
    ]
  },
  {
    title: "DATABASES & DATA MODELING",
    description: "Designing relational database schemas, query optimization, indexing, and ORMs to ensure performant transactions and robust data constraints.",
    skills: [
      {
        name: "POSTGRESQL & SUPABASE",
        description: "Structuring relational schemas, triggers, functions, row-level security (RLS) policies, and leveraging Supabase services (auth, storage buckets, and real-time subscription pools).",
        projects: [
          { title: "Drive Metrics Fleet Ecosystem", slug: "drive-metrics-fleet-ecosystem" },
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" }
        ]
      },
      {
        name: "MYSQL & SQL",
        description: "Configuring relational databases, complex query optimization, indexing, data migrations, and managing database connections with client libraries like mysql2.",
        projects: [
          { title: "TechRoots Zambia Corporate Website", slug: "techroots-zambia-corporate-website" }
        ]
      },
      {
        name: "DRIZZLE ORM & MIGRATIONS",
        description: "Writing declarative TypeScript schemas and managing migrations via drizzle-kit. Enables type-safe database queries, schema synchronizations, and quick data seeding operations.",
        projects: [
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" }
        ]
      }
    ]
  },
  {
    title: "DEVOPS & CLOUD TECHNOLOGIES",
    description: "Standardizing pipelines, containerizing systems, and automating deployments to cloud platforms and virtual private servers.",
    skills: [
      {
        name: "DOCKER & CONTAINERIZATION",
        description: "Writing multi-stage, secure production Dockerfiles to containerize applications (Next.js, Node.js), separating build phases, optimizing cache keys, and minimizing final image sizes.",
        projects: [
          { title: "TechRoots Zambia Corporate Website", slug: "techroots-zambia-corporate-website" },
          { title: "Drive Metrics Fleet Ecosystem", slug: "drive-metrics-fleet-ecosystem" }
        ]
      },
      {
        name: "CLOUD HOSTING & DEVOPS",
        description: "Configuring hostings on platforms like Vercel, Netlify, and self-hosted environments (Coolify on VPS). Setting up Google Cloud configurations and Cloud Build scripts for continuous delivery.",
        projects: [
          { title: "TechRoots Zambia Corporate Website", slug: "techroots-zambia-corporate-website" },
          { title: "Namar Technologies Corporate Website", slug: "namar-technologies-corporate-website" }
        ]
      },
      {
        name: "GIT & CI/CD",
        description: "Leveraging Git branching workflows, merging conflicts resolution, and automating release cycles to ensure reliable production code deployments.",
        projects: [
          { title: "TryBae Business Dashboard", slug: "trybae-business-dashboard" },
          { title: "inXource Payments Storefront", slug: "inxource-payments-storefront" },
          { title: "Inxource Marketing Website", slug: "inxource-marketing-website" },
          { title: "Drive Metrics Fleet Ecosystem", slug: "drive-metrics-fleet-ecosystem" },
          { title: "Eduroot School Management System", slug: "eduroot-school-management-system" },
          { title: "Namar Technologies Corporate Website", slug: "namar-technologies-corporate-website" },
          { title: "TechRoots Zambia Corporate Website", slug: "techroots-zambia-corporate-website" },
          { title: "Transformative Healing Clinic Website", slug: "transformative-healing-clinic-website" },
          { title: "Fivesphere Multi Trade Website", slug: "fivesphere-multi-trade-website" },
          { title: "Apparel Management System", slug: "apparel-management-system" }
        ]
      }
    ]
  }
];

const SkillsDetail: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-20 bg-terminal-bg text-terminal-text">
      <div className="container max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <Link
            href="/#skills"
            className="inline-flex items-center gap-1 text-terminal-textMuted hover:text-terminal-green transition-colors font-mono text-sm mb-3 group"
          >
            <span className="text-terminal-green">$</span>
            <span>cd ../</span>
            <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
            RETURN TO INDEX
          </Link>
          <h1 className="section-header">SKILLS NARRATIVE</h1>
          <p className="text-terminal-textMuted font-mono text-sm leading-relaxed mt-2 max-w-3xl">
            An in-depth guide to my technical expertise, capabilities, and practical deployments.
          </p>
        </div>

        <div className="space-y-8">
          {SKILLS_DATA.map((cat, cIdx) => (
            <section
              key={cIdx}
              className="card-terminal group"
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-terminal-green font-terminal">[</span>
                  <h2 className="text-terminal-text font-terminal text-lg uppercase tracking-wider">
                    {cat.title}
                  </h2>
                  <span className="text-terminal-green font-terminal">]</span>
                </div>
                <p className="text-terminal-textMuted font-mono text-sm leading-relaxed max-w-3xl">
                  {cat.description}
                </p>
              </div>

              <div className="space-y-6 divide-y divide-terminal-border/50">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`pt-4 ${sIdx === 0 ? "pt-0 border-t-0" : ""}`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="md:col-span-1">
                        <h3 className="text-terminal-green font-terminal text-base uppercase tracking-wider">
                          {skill.name}
                        </h3>
                      </div>

                      <div className="md:col-span-3 space-y-3">
                        <p className="text-terminal-textMuted font-mono text-sm leading-relaxed">
                          {skill.description}
                        </p>

                        {skill.projects.length > 0 && (
                          <div className="pt-2">
                            <span className="text-terminal-amber font-mono text-xs uppercase tracking-wider block mb-2">
                              INCORPORATED_IN:
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {skill.projects.map((proj, pIdx) => (
                                <Link
                                  key={pIdx}
                                  href={`/projects/${proj.slug}`}
                                  className="btn-terminal text-xs px-2 py-1"
                                >
                                  {proj.title.toUpperCase().replace(/\s+/g, '_')}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsDetail;