import React, { useEffect } from "react";
import {
  X,
  ExternalLink,
  Layers,
  Cpu,
  AlertCircle,
  Lightbulb,
  CheckCircle2
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";


export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-3xl my-8 bg-[#0d121d] border border-slate-700/80 rounded-3xl shadow-2xl shadow-black/90 p-6 sm:p-8 text-left overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-violet-600/30 text-violet-300 border border-violet-500/40">
                {project.category}
              </span>
              {project.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-slate-300 bg-slate-800 border border-slate-700">
                  {project.badge}
                </span>
              )}
            </div>
            <h3
              id="modal-project-title"
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
            >
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            aria-label="Close project details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="space-y-6 py-6 max-h-[68vh] overflow-y-auto pr-1">
          {/* Problem Statement */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <h4 className="text-xs uppercase font-mono font-bold text-violet-400 mb-1.5 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              Problem Solved
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2">
              Project Overview
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2">
              Verified Implemented Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture & Implementation Details */}
          <div className="space-y-4 pt-4 border-t border-slate-800/80">
            <div className="p-4 rounded-2xl bg-[#111726] border border-slate-800">
              <h4 className="text-xs uppercase font-mono font-bold text-blue-400 mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                System Architecture
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.architecture}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111726] border border-slate-800">
              <h4 className="text-xs uppercase font-mono font-bold text-indigo-400 mb-2 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Implementation Choices & Design Decisions
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.implementationChoices}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111726] border border-slate-800">
              <h4 className="text-xs uppercase font-mono font-bold text-amber-400 mb-2 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                Key Technical Challenges
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.keyChallenges}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#111726] border border-slate-800">
              <h4 className="text-xs uppercase font-mono font-bold text-emerald-400 mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                What I Learned
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.whatILearned}
              </p>
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <h4 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 transition-colors shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View Repository</span>
            </a>


            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 border border-violet-400/40 transition-colors shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
