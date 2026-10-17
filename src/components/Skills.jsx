import React from "react";
import { skillCategories } from "../data/skills";
import {
  Code,
  Layout,
  Server,
  Database,
  Terminal,
  Cpu,
  CheckCircle,
  Sparkles
} from "lucide-react";

export default function Skills() {
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Languages":
        return Code;
      case "Frontend Development":
        return Layout;
      case "Backend & APIs":
        return Server;
      case "Databases & Storage":
        return Database;
      case "Developer Tools & Workflow":
        return Terminal;
      default:
        return Cpu;
    }
  };

  return (
    <section id="skills" className="py-24 relative border-t border-slate-900" aria-label="Technical Skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Technical Skills & Tooling
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Technologies and developer tooling actively used across my coursework, internships, and full-stack projects.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.category);
            return (
              <div
                key={idx}
                className="bg-[#0d121d] rounded-2xl border border-slate-800/80 p-6 flex flex-col justify-between hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-violet-950/10"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/30 flex items-center justify-center text-violet-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {cat.category}
                      </h3>
                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills Badges List */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800/60">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                          skill.highlight
                            ? "bg-slate-900 text-white border border-slate-700 hover:border-violet-500/50"
                            : "bg-slate-900/60 text-slate-300 border border-slate-800/80 hover:text-white"
                        }`}
                      >
                        <span className="font-semibold">{skill.name}</span>
                        {skill.tag && (
                          <span className="text-[10px] text-slate-400 font-mono pl-1 border-l border-slate-700/80">
                            {skill.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{cat.skills.length} competencies</span>
                  <span className="text-violet-400 font-semibold">Verified in projects</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on genuine proficiency */}
        <div className="mt-12 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-400 leading-relaxed">
            <span className="font-semibold text-slate-300">Recruiter Note:</span> Skills listed reflect hands-on development experience in production repositories, academic projects, and algorithmic practice without arbitrary percentage bars.
          </p>
        </div>
      </div>
    </section>
  );
}

