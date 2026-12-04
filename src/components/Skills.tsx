import React from 'react';
import Link from 'next/link';

const categories = [
  {
    title: 'PROGRAMMING_LANGUAGES',
    items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'Java', 'SQL'],
  },
  {
    title: 'FRAMEWORKS_LIBRARIES',
    items: [
      'React.js', 'Vite', 'Vue.js',
      'Node.js + Express.js', 'ASP.NET Core', 'ASP.NET Blazor', 'MudBlazor',
      'React Native', 'Flutter (beginner)',
      'Tailwind CSS', 'Bootstrap', 'Framer Motion',
    ],
  },
  {
    title: 'WEB_DEVELOPMENT',
    items: [
      'React.js (Hooks & Context API)', 'Tailwind CSS', 'Bootstrap',
      'Node.js (Express.js)', 'ASP.NET (Blazor Server & WASM)',
      'Redux Toolkit', 'Context API',
      'RESTful APIs', 'Axios', 'Supabase',
      'Tumeny & Pesapal payment APIs',
      'JWT Authentication', 'HTTPS', 'Input Validation',
      'Responsive Design & UI/UX Optimization',
    ],
  },
  {
    title: 'INFRASTRUCTURE_DEVOPS',
    items: [
      'Linux VPS Management (Ubuntu)', 'Coolify',
      'Nginx & Traefik (reverse proxies, load balancing)',
      'PM2 process management', 'Docker containerization',
      'pnpm package management', 'Git / GitHub',
      'Postman', 'JetBrains Rider', 'VS Code',
    ],
  },
  {
    title: 'DATABASES',
    items: [
      'MySQL', 'MongoDB', 'Supabase (PostgreSQL)',
      'CRUD Operations', 'Schema Design', 'Query Optimization',
      'JSON & JSONB data handling',
    ],
  },
  {
    title: 'DEV_TOOLS_COMMUNICATION',
    items: [
      'VS Code', 'Rider', 'Postman', 'Git / GitHub', 'Figma',
      'Adobe Photoshop & Illustrator',
      'Technical Writing & Research',
      'Microsoft Office Suite',
      'Agile Collaboration & Version Control Workflows',
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative" aria-labelledby="skills-heading">
      <div className="container">
        <div className="mb-12">
          <p className="section-subheader">$ cat ./skills/manifest.json</p>
          <h2 id="skills-heading" className="section-header">SKILLS & TECHNOLOGIES</h2>
          <p className="text-terminal-textMuted font-mono text-sm leading-relaxed max-w-2xl">
            A pragmatic toolkit spanning full-stack web development, mobile apps, database architecture, and cloud infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {categories.map((cat, catIndex) => (
            <div
              key={cat.title}
              className="card-terminal group boot-sequence"
              style={{ animationDelay: `${catIndex * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-terminal-green text-lg font-terminal">[</span>
                  <h3 className="text-terminal-text font-terminal text-sm uppercase tracking-wider">
                    {cat.title}
                  </h3>
                  <span className="text-terminal-green text-lg font-terminal">]</span>
                </div>
                <span className="text-terminal-textMuted text-xs font-mono">
                  {cat.items.length} modules
                </span>
              </div>

              <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {cat.items.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-terminal-textMuted font-mono text-sm leading-snug group-hover:text-terminal-text transition-colors duration-150 cursor-default"
                    style={{ animationDelay: `${skillIndex * 30}ms` }}
                  >
                    <span className="text-terminal-green font-terminal">$</span>
                    <span className="text-terminal-blue">{skill}</span>
                    <span className="ml-auto text-terminal-borderBright font-terminal text-xs">[OK]</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-4 border-t border-terminal-border/50">
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1 text-terminal-textMuted hover:text-terminal-green transition-colors font-mono text-xs uppercase tracking-wider group"
                >
                  VIEW DETAILED MANIFEST
                  <span className="transform group-hover:translate-x-1 transition-transform text-terminal-green">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;