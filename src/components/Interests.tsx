import React from "react";

const interests = [
  { id: "drawing", label: "DRAWING & ART", desc: "Digital illustration & traditional sketching", icon: "🎨" },
  { id: "music", label: "MUSIC", desc: "Listening, producing, and discovering new sounds", icon: "🎵" },
  { id: "coding", label: "CODING", desc: "Side projects, open source, learning new stacks", icon: "💻" },
  { id: "anime", label: "ANIME & GAMING", desc: "JRPGs, strategy games, seasonal anime", icon: "🎮" },
  { id: "learning", label: "LEARNING NEW THINGS", desc: "Always exploring: ML, systems, languages", icon: "📚" },
  { id: "events", label: "TECH EVENTS", desc: "Hackathons, meetups, dev conferences", icon: "🗓️" },
  { id: "community", label: "CHURCH & COMMUNITY", desc: "Faith, service, local community building", icon: "🤝" },
];

const Interests: React.FC = () => {
  return (
    <section id="interests" className="py-24 relative" aria-labelledby="interests-heading">
      <div className="container">
        <div className="mb-12">
          <p className="section-subheader">$ cat ./config/interests.json</p>
          <h2 id="interests-heading" className="section-header">INTERESTS & PASSIONS</h2>
          <p className="text-terminal-textMuted font-mono text-sm leading-relaxed max-w-2xl">
            Beyond the terminal — what keeps me inspired when the screen goes dark.
          </p>
        </div>

        <div className="terminal-window overflow-hidden">
          <div className="terminal-header border-b border-terminal-border px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="terminal-dot terminal-dot-close" />
              <div className="terminal-dot terminal-dot-minimize" />
              <div className="terminal-dot terminal-dot-maximize" />
            </div>
            <span className="terminal-title ml-3">interests/ — active modules</span>
            <div className="ml-auto text-terminal-textMuted text-xs font-mono">
              {interests.length} modules loaded
            </div>
          </div>

          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 divide-y divide-x divide-terminal-border/50">
            {interests.map((interest, index) => (
              <div
                key={interest.id}
                className="group p-4 relative hover:bg-terminal-bg/50 transition-colors duration-200"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl filter drop-shadow-[0_0_8px_rgba(63,185,80,0.3)]" aria-hidden="true">
                    {interest.icon}
                  </span>
                  <div>
                    <div className="text-terminal-green font-terminal text-xs uppercase tracking-wider">
                      {interest.id}
                    </div>
                    <h3 className="text-terminal-text font-terminal text-sm uppercase tracking-wider group-hover:text-terminal-green transition-colors">
                      {interest.label}
                    </h3>
                  </div>
                </div>
                <p className="text-terminal-textMuted font-mono text-xs leading-relaxed">
                  {interest.desc}
                </p>
                <div className="absolute bottom-3 right-3 text-terminal-green/30 group-hover:text-terminal-green/70 transition-colors font-terminal text-xs">
                  [ ACTIVE ]
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-terminal-textMuted font-mono text-sm mb-4">
            &gt; SYSTEM STATUS: ALL MODULES OPERATIONAL
          </p>
          <div className="flex justify-center gap-4 text-terminal-textMuted font-mono text-xs">
            <span>CPU: 12%</span>
            <span>MEM: 2.1GB/16GB</span>
            <span>UPTIME: 24y 3m 12d</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Interests;