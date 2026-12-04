import React from 'react';
import Link from 'next/link';

const categories = [
  {
    title: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'Java', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      'React.js', 'Vite', 'Vue.js',
      'Node.js + Express.js', 'ASP.NET Core', 'ASP.NET Blazor', 'MudBlazor',
      'React Native', 'Flutter (beginner)',
      'Tailwind CSS', 'Bootstrap', 'Framer Motion',
    ],
  },
  {
    title: 'Web Development',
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
    title: 'Infrastructure & DevOps',
    items: [
      'Linux VPS Management (Ubuntu)', 'Coolify',
      'Nginx & Traefik (reverse proxies, load balancing)',
      'PM2 process management', 'Docker containerization',
      'pnpm package management', 'Git / GitHub',
      'Postman', 'JetBrains Rider', 'VS Code',
    ],
  },
  {
    title: 'Databases',
    items: [
      'MySQL', 'MongoDB', 'Supabase (PostgreSQL)',
      'CRUD Operations', 'Schema Design', 'Query Optimization',
      'JSON & JSONB data handling',
    ],
  },
  {
    title: 'Dev Tools & Communication',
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
    <section id="skills" className="py-24 bg-stone-50 dark:bg-stone-950 transition-colors duration-300">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-body font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-6">
              Capabilities
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-medium leading-[1.05] text-ink-900 dark:text-stone-50 mb-6">
              Skills & Technologies
            </h2>
            <p className="text-ink-500 dark:text-ink-200 font-body text-sm leading-relaxed mb-8 max-w-sm">
              A pragmatic toolkit spanning full-stack web development,
              mobile apps, database architecture, and cloud infrastructure.
            </p>
            <Link
              href="/skills"
              className="inline-flex items-center text-sm font-body font-medium text-ink-900 dark:text-stone-100 hover:text-ink-500 dark:hover:text-ink-200 transition-colors group"
            >
              Explore Detailed Narrative
              <span className="transform group-hover:translate-x-1 transition-transform ml-1.5">→</span>
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
              {categories.map((cat) => (
                <div key={cat.title}>
                  <h3 className="text-sm font-body font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-4">
                    {cat.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {cat.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start text-ink-900 dark:text-stone-100 font-body text-base leading-snug"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-ink-900 dark:bg-stone-100 mr-3 mt-2 flex-shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;