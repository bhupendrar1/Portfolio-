import React from "react";
import { experienceData } from "../data/experience";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Building2,
  Users
} from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative border-t border-slate-900" aria-label="Development Experience">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>PRACTICAL EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Development Experience & Roles
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Professional internship contribution and college society technical roles, clearly distinguished to present an authentic trajectory.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical timeline spine */}
          <div
            className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-600 via-indigo-600/40 to-slate-800"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {experienceData.map((exp, idx) => (
              <div key={idx} className="relative pl-12 sm:pl-20">
                {/* Timeline node icon */}
                <div className="absolute left-1.5 sm:left-5.5 top-1.5 w-6 h-6 rounded-full bg-[#07090e] border-2 border-violet-500 flex items-center justify-center text-violet-400 shadow-md shadow-violet-900/50">
                  <span className="w-2 h-2 rounded-full bg-violet-400" />
                </div>

                {/* Main Card */}
                <div className="bg-[#0d121d] rounded-3xl border border-slate-800/80 p-6 sm:p-8 hover:border-slate-700 transition-all shadow-lg">
                  {/* Top Bar with Distinguishing Type Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                          exp.type === "Professional Internship"
                            ? "bg-violet-950/80 text-violet-300 border border-violet-700/50"
                            : "bg-blue-950/80 text-blue-300 border border-blue-700/50"
                        }`}
                      >
                        {exp.type}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {exp.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-violet-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Role Title and Company */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm sm:text-base font-semibold text-violet-400">
                        {exp.company}
                      </span>
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-slate-300 transition-colors"
                          aria-label={`View ${exp.company} repository`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Bullet points from resume */}
                  <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-800/80">
                    {exp.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                        <span className="leading-relaxed">{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/60">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

