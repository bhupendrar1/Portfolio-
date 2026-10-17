import React from "react";
import { educationData } from "../data/education";
import {
  GraduationCap,
  Calendar,
  MapPin,
  Sparkles,
  Award,
  CheckCircle2
} from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 relative border-t border-slate-900" aria-label="Education History">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Education & Qualifications
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Formal Computer Science engineering coursework and foundational higher secondary schooling.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="bg-[#0d121d] rounded-3xl border border-slate-800/80 p-6 sm:p-8 flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg"
            >
              <div>
                {/* Header with Icon and Dates */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
                    {edu.period}
                  </span>
                </div>

                {/* Institution Name */}
                <h3 className="text-xl font-bold text-white tracking-tight mb-1">
                  {edu.institution}
                </h3>

                <p className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {edu.location}
                </p>

                {/* Degree */}
                <p className="text-sm font-semibold text-slate-200 mb-3">
                  {edu.degree}
                </p>

                {/* Score badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-950/40 border border-violet-800/40 text-xs font-mono text-violet-300 mb-6">
                  <Award className="w-4 h-4 text-violet-400" />
                  <span className="font-bold">{edu.score}</span>
                  <span className="text-[10px] text-slate-400">({edu.scoreLabel})</span>
                </div>

                {/* Highlights */}
                <div className="space-y-2 pt-4 border-t border-slate-800/60">
                  {edu.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/50 text-[11px] font-mono text-slate-400">
                Verified from academic records
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

