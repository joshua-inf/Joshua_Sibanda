import React from "react";
import {
  Palette,
  Music,
  Code2,
  Gamepad2,
  BookOpen,
  Users,
  HeartHandshake,
  CalendarDays,
} from "lucide-react";

const interests = [
  { icon: Palette, label: "Drawing & Art" },
  { icon: Music, label: "Music" },
  { icon: Code2, label: "Coding" },
  { icon: Gamepad2, label: "Anime & Gaming" },
  { icon: BookOpen, label: "Learning New Things" },
  { icon: CalendarDays, label: "Attending Tech Events" },
  { icon: HeartHandshake, label: "Church & Community" },
];

const Interests: React.FC = () => {
  return (
    <section id="interests" className="py-24 bg-stone-100/50 dark:bg-stone-900/50 transition-colors duration-300">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-sm font-body font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-4">
            Beyond the Screen
          </p>
          <h2 className="text-4xl md:text-5xl font-heading font-medium text-ink-900 dark:text-stone-50">
            Interests &amp; Passions
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-stone-200 dark:bg-stone-800 rounded-lg border border-stone-200 dark:border-stone-800 overflow-hidden">
          {interests.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-4 bg-stone-50 dark:bg-stone-950 px-6 py-10 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-center text-ink-900 dark:text-stone-100">
                <Icon size={22} />
              </div>
              <span className="text-sm font-body font-medium text-ink-900 dark:text-stone-100">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;