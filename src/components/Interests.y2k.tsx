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
    <section id="interests" className="scroll-mt-28 py-20 relative" aria-labelledby="interests-heading">
      <div className="container">
        <div className="mb-12">
          <p className="y2k-subheader">C:\JOSHUA\ABOUT\INTERESTS.INI</p>
          <h2 id="interests-heading" className="y2k-section-header">INTERESTS &amp; PASSIONS</h2>
          <p className="text-y2k-text font-y2k text-sm leading-relaxed max-w-2xl">
            Beyond the screen — what keeps me inspired when the monitor goes dark.
          </p>
        </div>

        <div className="y2k-window overflow-hidden">
          <div className="y2k-header border-b-4 border-y2k-borderDark px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="y2k-button y2k-button-close" />
              <div className="y2k-button y2k-button-minimize" />
              <div className="y2k-button y2k-button-maximize" />
            </div>
            <span className="y2k-title ml-3">INTERESTS.INI — ACTIVE MODULES</span>
            <div className="ml-auto text-white text-xs font-mono font-bold">
              {interests.length} modules loaded
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {interests.map((interest, index) => (
              <div
                key={interest.id}
                className="group p-4 bg-white border-2 border-y2k-border hover:border-y2k-pinkDark hover:bg-y2k-bg transition-all duration-150 shadow-y2k-sm flex flex-col justify-between"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl" aria-hidden="true">
                      {interest.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-y2k-limeDark font-mono font-bold text-[11px] uppercase tracking-wider">
                        #{interest.id}
                      </div>
                      <h3 className="text-y2k-text font-pixel text-xs uppercase tracking-wider group-hover:text-y2k-pinkDark transition-colors">
                        {interest.label}
                      </h3>
                    </div>
                  </div>
                  <p className="text-y2k-textMuted font-mono text-xs leading-relaxed">
                    {interest.desc}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-y2k-border/40 text-right text-y2k-pinkDark font-pixel text-[10px]">
                  [ ACTIVE ]
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Interests;