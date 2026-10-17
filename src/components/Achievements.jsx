import React from "react";
import { achievementsData } from "../data/achievements";
import { personalInfo } from "../data/personalInfo";
import {
  Trophy,
  Code2,
  Medal,
  Sparkles,
  ExternalLink,
  Target,
  Flame,
  Award
} from "lucide-react";
import { LeetCodeIcon } from "./BrandIcons";


export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative border-t border-slate-900" aria-label="Achievements & Problem Solving">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>PROBLEM SOLVING & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Problem-Solving & Milestones
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Verified milestones across algorithmic problem-solving, competitive coding, hackathons, and leadership credentials.
          </p>
        </div>

        {/* LeetCode & DSA Banner Card */}
        <div className="max-w-4xl mx-auto mb-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-violet-950/60 via-[#0d121d] to-blue-950/50 border border-violet-800/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-left">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-violet-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
              <Code2 className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  LEETCODE · 100 DAYS BADGE
                </span>
                <span className="text-xs text-slate-400 font-mono">CodeChef 2★</span>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                250+ Algorithmic Problems Solved
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-lg">
                Daily algorithmic discipline covering arrays, dynamic programming, trees, graphs, and system design fundamentals.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto">
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 shadow-md shadow-amber-950/40 border border-amber-400/30 transition-all hover:scale-[1.02]"
            >
              <LeetCodeIcon className="w-4 h-4" />
              <span>Verify on LeetCode</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

          </div>
        </div>

        {/* Achievements Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0d121d] border border-slate-800/80 hover:border-slate-700 transition-all shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-900 border border-slate-700 text-violet-300">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {item.category}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white tracking-tight mb-2">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.url && item.linkText && (
                <div className="mt-5 pt-3 border-t border-slate-800/60">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    <span>{item.linkText}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
