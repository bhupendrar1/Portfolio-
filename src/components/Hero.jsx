import React, { useState, useEffect } from "react";
import { personalInfo } from "../data/personalInfo";
import {
  FileDown,
  ArrowRight,
  Code2,
  Mail,
  Sparkles,
  CheckCircle2,
  Database,
  Server,
  Layers
} from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "./BrandIcons";


export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const roles = [
    "MERN Stack Developer",
    "Full Stack Developer",
    "Software Engineer",
    "React.js Developer"
  ];

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden"
      aria-label="Introduction & Overview"
    >
      {/* Background radial gradient glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-violet-600/15 via-blue-600/10 to-transparent blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-6 w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{personalInfo.eyebrow}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-4">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">
                Bhupendra Singh
              </span>
              <span className="text-violet-500">.</span>
            </h1>

            {/* Sub-headline with dynamic role cycler */}
            <div className="flex flex-wrap items-center gap-2 text-xl sm:text-2xl font-semibold text-slate-200 mb-4 min-h-[2.5rem]">
              <span>Specializing as a</span>
              <span className="inline-block px-3 py-1 rounded-lg bg-violet-950/60 border border-violet-500/30 text-violet-300 font-mono text-lg sm:text-xl transition-all duration-300">
                {roles[currentRoleIndex]}
              </span>
            </div>

            {/* Strong professional statement */}
            <p className="text-lg sm:text-xl font-medium text-slate-200 mb-3 leading-relaxed">
              {personalInfo.statement}
            </p>

            {/* Short paragraph description */}
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mb-8 leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 shadow-lg shadow-violet-900/30 transition-all hover:scale-[1.02] active:scale-[0.98] border border-violet-400/30"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 text-violet-200" />
              </a>

              <a
                href={personalInfo.assets.resumePdf}
                download="Bhupendra_Singh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/90 hover:bg-slate-800 hover:text-white border border-slate-700/80 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-sm"
              >
                <FileDown className="w-4 h-4 text-violet-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                <span>Let's Connect</span>
                <span className="text-violet-400">&rarr;</span>
              </a>
            </div>

            {/* Compact Profile Links Bar */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <span className="text-slate-500 uppercase tracking-wider text-[11px] font-semibold">
                Verified Profiles:
              </span>

              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                aria-label="Bhupendra Singh's GitHub Profile"
              >
                <GithubIcon className="w-3.5 h-3.5 text-violet-400" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                aria-label="Bhupendra Singh's LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={personalInfo.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                aria-label="Bhupendra Singh's LeetCode Profile"
              >
                <LeetCodeIcon className="w-3.5 h-3.5 text-amber-400" />
                <span>LeetCode</span>
              </a>

            </div>
          </div>

          {/* Right Column: Headshot / Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Subtle backglow */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-blue-600/20 to-cyan-500/10 rounded-3xl blur-2xl -z-10"
                aria-hidden="true"
              />

              {/* Main portrait frame */}
              <div className="relative bg-[#0d121d] rounded-3xl border border-slate-800 p-4 sm:p-5 shadow-2xl shadow-black/80">
                {/* Available for hire status tag */}
                <div className="absolute top-7 right-7 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-emerald-500/30 backdrop-blur-md text-[11px] font-medium text-emerald-400 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Available for Hire</span>
                </div>

                {/* Image Container with Fallback */}
                <div className="relative w-full aspect-[4/4.6] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800/80 flex items-center justify-center">
                  {!imageError ? (
                    <img
                      src={personalInfo.assets.profileImage}
                      alt="Bhupendra Singh - MERN Stack Developer Headshot"
                      className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                      onLoad={(e) => {
                        if (e.target.naturalWidth <= 10) {
                          setImageError(true);
                        } else {
                          setImageError(false);
                        }
                      }}
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    /* Elegant SVG Fallback & Monogram Card */
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#131a29] to-[#0a0e17]">
                      <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white text-4xl font-extrabold shadow-xl shadow-violet-900/40 mb-4 border border-violet-400/40">
                        {personalInfo.monogram}
                      </div>
                      <h2 className="text-xl font-bold text-white mb-1">
                        {personalInfo.name}
                      </h2>
                      <p className="text-xs font-mono text-violet-400 mb-3">
                        Full-Stack Software Engineer
                      </p>
                      <p className="text-[11px] text-slate-400 max-w-[240px] leading-relaxed">
                        Ajay Kumar Garg Engineering College · B.Tech CSE (Oct 2023–Present)
                      </p>
                    </div>
                  )}

                  {/* Subtle bottom fade into card border */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d121d] via-[#0d121d]/40 to-transparent pointer-events-none" />
                </div>

                {/* Bottom Card Summary */}
                <div className="mt-4 pt-4 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">B.Tech CSE</span>
                    <span className="font-mono text-slate-200 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
                      CGPA: 7.85*
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-800/50 text-center">
                    <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
                      <p className="text-base font-bold text-white">250+</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">DSA Solved</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
                      <p className="text-base font-bold text-violet-400">MERN</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Full Stack</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
                      <p className="text-base font-bold text-blue-400">3x</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">SSB Rec.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
