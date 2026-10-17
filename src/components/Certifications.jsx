import React from "react";
import { certificationsData } from "../data/certifications";
import { Award, Sparkles, CheckCircle2, BookmarkCheck } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative border-t border-slate-900" aria-label="Certifications">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Technical Certifications
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Verified technical coursework and accreditations earned from industry learning programs.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="bg-[#0d121d] rounded-2xl border border-slate-800/80 p-6 flex flex-col justify-between hover:border-slate-700 transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-950/60 border border-violet-800/40 flex items-center justify-center text-violet-400">
                    <BookmarkCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800">
                    {cert.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight mb-1">
                  {cert.title}
                </h3>

                <p className="text-xs font-semibold text-violet-400 mb-3">
                  Issued by: {cert.issuer}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed">
                  Focus: {cert.focus}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-[11px] font-mono text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Resume Credential</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

