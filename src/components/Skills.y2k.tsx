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
    <section id="skills" className="scroll-mt-28 py-20 relative" aria-labelledby="skills-heading">
      <div className="container">
        <div className="mb-12">
          <p className="y2k-subheader">C:\JOSHUA\SKILLS\TOOLKIT.EXE</p>
          <h2 id="skills-heading" className="y2k-section-header">SKILLS &amp; TECHNOLOGIES</h2>
          <p className="text-y2k-text font-y2k text-sm leading-relaxed max-w-2xl">
            A pragmatic toolkit spanning full-stack web development, mobile apps, database architecture, and cloud infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, catIndex) => (
            <div
              key={cat.title}
              className="y2k-card group boot-sequence-y2k"
              style={{ animationDelay: `${catIndex * 80}ms` }}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-y2k-pinkDark text-sm font-pixel">[</span>
                  <h3 className="text-y2k-text font-pixel text-xs uppercase tracking-wider truncate">
                    {cat.title}
                  </h3>
                  <span className="text-y2k-pinkDark text-sm font-pixel">]</span>
                </div>
                <span className="text-y2k-textMuted text-xs font-mono shrink-0">
                  {cat.items.length} items
                </span>
              </div>

              <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {cat.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-y2k-text font-mono text-sm leading-snug transition-colors duration-150 cursor-default"
                  >
                    <span className="text-y2k-limeDark font-pixel text-[10px]">★</span>
                    <span className="text-y2k-blueDark font-semibold">{skill}</span>
                    <span className="ml-auto text-y2k-limeDark text-[10px] font-pixel shrink-0">[OK]</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-4 border-t-2 border-y2k-border">
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1 text-y2k-pinkDark hover:text-y2k-text transition-colors font-mono font-bold text-xs uppercase tracking-wider group"
                >
                  VIEW DETAILED MATRIX
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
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