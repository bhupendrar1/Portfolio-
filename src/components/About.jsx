import React from "react";
import { personalInfo } from "../data/personalInfo";
import {
  Code,
  Server,
  Database,
  ShieldCheck,
  GitBranch,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Briefcase
} from "lucide-react";

export default function About() {
  const engineeringFocus = [
    {
      icon: Code,
      title: "Reusable React Components",
      desc: "Creating modular, composable, and accessible UI architectures that ensure consistency across complex views."
    },
    {
      icon: Server,
      title: "REST APIs & Backend Services",
      desc: "Architecting clean Express.js route handlers, centralized error middleware, and modular controllers."
    },
    {
      icon: Database,
      title: "Databases & Schemas",
      desc: "Structuring Mongoose schemas, relational tables, indexing, and transactional integrity for high reliability."
    },
    {
      icon: ShieldCheck,
      title: "Authentication & Security",
      desc: "Implementing JWT token flows, HTTP-only cookies, password hashing with bcrypt, and role authorization."
    },
    {
      icon: GitBranch,
      title: "Maintainable Code & Git",
      desc: "Writing clean, self-documenting code with meaningful commit histories and structured branch workflows."
    },
    {
      icon: GraduationCap,
      title: "Engineering Best Practices",
      desc: "Constantly refining algorithmic efficiency, data structures, and industry-standard design patterns."
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-slate-900" aria-label="About Bhupendra Singh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>BACKGROUND & OBJECTIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            A Little About Me
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Early-career software engineer with an educational foundation in Computer Science and hands-on MERN stack project experience.
          </p>
        </div>

        {/* Narrative & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5 bg-[#0d121d] p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
              Academic Background & Development Journey
            </h3>

            {personalInfo.aboutDetailed.map((paragraph, idx) => (
              <p key={idx} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Target Roles Card */}
            <div className="pt-6 border-t border-slate-800/80">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-mono font-semibold mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-violet-400" />
                Target Opportunities:
              </p>
              <div className="flex flex-wrap gap-2">
                {personalInfo.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/70 text-xs font-medium text-slate-200"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 group"
              >
                <span>View verified project implementations</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Highlights & Metrics */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {personalInfo.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#0d121d] border border-slate-800/80 hover:border-slate-700 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-violet-500/60" />
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-white tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Focus Grid */}
        <div className="pt-8">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white tracking-tight">
              Core Engineering Focus
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Key areas of software engineering and development where I apply my daily problem-solving effort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {engineeringFocus.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0d121d] border border-slate-800/80 hover:border-violet-500/40 hover:bg-[#121929] transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400 mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2 group-hover:text-violet-200 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

