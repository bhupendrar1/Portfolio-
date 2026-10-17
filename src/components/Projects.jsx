import React, { useState } from "react";
import { projectsData } from "../data/projects";
import ProjectModal from "./ProjectModal";
import {
  ExternalLink,
  Sparkles,
  Info,
  CheckCircle2,
  Filter,
  Search,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  FileText
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";


export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Full Stack", "Backend", "Frontend"];

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory =
      activeFilter === "All" || project.category === activeFilter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) =>
        tech.toLowerCase().includes(searchQuery.toLowerCase())
      ) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Render a high-fidelity visual UI mockup tailored to each real project
  const renderProjectMockup = (project) => {
    switch (project.id) {
      case "smartresume-ai":
        return (
          <div className="w-full h-48 bg-[#090e18] p-4 flex flex-col justify-between border-b border-slate-800 font-mono text-xs select-none">
            {/* Header bar */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-[11px] text-slate-400 font-medium ml-2">SmartResumeAI · ATS Engine</span>
              </div>
              <span className="text-[10px] text-violet-400 bg-violet-950/60 px-2 py-0.5 rounded border border-violet-800/40">
                Cohere AI
              </span>
            </div>
            {/* Mock stats row */}
            <div className="grid grid-cols-3 gap-2 my-2">
              <div className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-center">
                <p className="text-[10px] text-slate-400">Match Score</p>
                <p className="text-base font-bold text-emerald-400">88%</p>
              </div>
              <div className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-center">
                <p className="text-[10px] text-slate-400">ATS Rating</p>
                <p className="text-base font-bold text-blue-400">92/100</p>
              </div>
              <div className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-center">
                <p className="text-[10px] text-slate-400">Missing Skills</p>
                <p className="text-base font-bold text-amber-400">3 Found</p>
              </div>
            </div>
            {/* Evaluation chips */}
            <div className="flex items-center gap-2 text-[10px]">
              <span className="bg-emerald-950/50 text-emerald-300 px-2 py-1 rounded border border-emerald-800/40">
                ✓ React 19 & Node.js Matched
              </span>
              <span className="bg-amber-950/50 text-amber-300 px-2 py-1 rounded border border-amber-800/40">
                ! Docker Suggested
              </span>
            </div>
          </div>
        );

      case "finledger":
        return (
          <div className="w-full h-48 bg-[#090e18] p-4 flex flex-col justify-between border-b border-slate-800 font-mono text-xs select-none">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500/80" />
                <span className="text-[11px] text-slate-300 font-medium">FinLedger API · Core Banking</span>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                POST /api/transfer 200 OK
              </span>
            </div>
            {/* Ledger entry mockup */}
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800/80 space-y-1.5 text-[11px]">
              <div className="flex justify-between items-center text-slate-400">
                <span>Account #8491...02</span>
                <span className="text-emerald-400 font-bold">+₹45,000.00 [CREDIT]</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Account #1102...49</span>
                <span className="text-rose-400 font-bold">-₹45,000.00 [DEBIT]</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 border-t border-slate-800">
                <span>Status: Balanced (Audit ID: #tx_9841)</span>
                <span className="text-blue-400">JWT Verified</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">Bcrypt Hashed</span>
              <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">Token Blacklist Active</span>
            </div>
          </div>
        );

      case "taskflow":
        return (
          <div className="w-full h-48 bg-[#090e18] p-4 flex flex-col justify-between border-b border-slate-800 font-mono text-xs select-none">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                <span className="text-[11px] text-slate-300 font-medium">TaskFlow Dashboard</span>
              </div>
              <span className="text-[10px] text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800/40">
                6 Tasks Active
              </span>
            </div>
            {/* Task list mockup */}
            <div className="space-y-1.5 my-1">
              <div className="flex items-center justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-[11px]">
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="w-3.5 h-3.5 rounded bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-[9px] text-emerald-400">✓</span>
                  <span>Implement JWT Auth Middleware</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-violet-950 text-violet-300 font-sans font-semibold">Backend</span>
              </div>
              <div className="flex items-center justify-between bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-[11px]">
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="w-3.5 h-3.5 rounded border border-slate-600" />
                  <span>Build Responsive Task Grid Filter</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 font-sans font-semibold">Frontend</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Filter: All | Pending | Done</span>
              <span className="text-teal-400">MongoDB Atlas Connected</span>
            </div>
          </div>
        );

      case "skillgap-ai":
        return (
          <div className="w-full h-48 bg-[#090e18] p-4 flex flex-col justify-between border-b border-slate-800 font-mono text-xs select-none">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <span className="text-[11px] text-purple-300 font-medium">SkillGapAI · Explainable NLP</span>
              <span className="text-[10px] text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800/40">
                7-Step Pipeline
              </span>
            </div>
            <div className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 space-y-1 text-[11px]">
              <div className="flex justify-between text-slate-300">
                <span>Semantic Similarity Score:</span>
                <span className="text-purple-400 font-bold">0.86 (High)</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">
                Explainability: Candidate demonstrated solid backend fundamentals with Express; gap identified in Kubernetes orchestration.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <span className="bg-purple-950/80 text-purple-300 px-2 py-0.5 rounded border border-purple-800/40">Curricula Generated</span>
              <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">Deterministic</span>
            </div>
          </div>
        );

      case "tunesphere":
        return (
          <div className="w-full h-48 bg-[#090e18] p-4 flex flex-col justify-between border-b border-slate-800 font-mono text-xs select-none">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <span className="text-[11px] text-amber-300 font-medium">TuneSphere · Audio Streaming API</span>
              <span className="text-[10px] text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                HTTP-Only Cookies
              </span>
            </div>
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 space-y-1.5 text-[11px]">
              <div className="flex justify-between text-slate-300">
                <span>Route: GET /api/albums/:id/tracks</span>
                <span className="text-emerald-400">200 OK</span>
              </div>
              <div className="text-[10px] text-slate-400">
                <span>Stream Token: Valid · Cloudinary CDN CDN Link Verified</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Security: Protected Endpoints</span>
              <span className="text-amber-400">Mongoose Relational Schemas</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-48 bg-[#090e18] p-4 flex flex-col justify-between border-b border-slate-800 font-mono text-xs select-none">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
              <span className="text-[11px] text-rose-300 font-medium">MyApniDukaan · E-Commerce Frontend</span>
              <span className="text-[10px] text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/40">
                React Router DOM
              </span>
            </div>
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 space-y-1 text-[11px]">
              <div className="flex justify-between text-slate-300">
                <span>Cart Items: 3 Products</span>
                <span className="text-rose-400 font-bold">Total: ₹3,499</span>
              </div>
              <p className="text-[10px] text-slate-400">Dynamic Context State · Responsive Checkout Navigation</p>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Theme: Light / Dark Toggle</span>
              <span className="text-rose-400">SPA Architecture</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-24 relative border-t border-slate-900" aria-label="Featured Projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-medium text-violet-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>FEATURED IMPLEMENTATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Featured Engineering Projects
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Real, functional applications and backend architectures built with full source code on GitHub. Inspect architecture, problem statements, and implementation choices.
          </p>
        </div>

        {/* Filter Tabs and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800/80">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? "bg-violet-600 text-white shadow-md shadow-violet-900/30"
                    : "bg-[#0d121d] text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by tech or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#0d121d] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-[#0d121d] rounded-3xl border border-slate-800/80 overflow-hidden flex flex-col justify-between hover:border-slate-700 hover:shadow-2xl hover:shadow-violet-950/20 transition-all duration-300"
            >
              <div>
                {/* CSS Visual Mockup */}
                {renderProjectMockup(project)}

                {/* Card Content */}
                <div className="p-6">
                  {/* Category and Highlights */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-violet-600/20 text-violet-300 border border-violet-500/30">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-slate-300 bg-slate-800 border border-slate-700">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-violet-300 transition-colors mb-2">
                    {project.title}
                  </h3>

                  {/* One-Sentence Problem Statement */}
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 mb-3 text-xs text-slate-300">
                    <span className="font-semibold text-slate-200">Problem: </span>
                    {project.problem}
                  </div>

                  {/* Clear Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* 3 Verified Bullet Features */}
                  <div className="space-y-1.5 mb-5 pt-3 border-t border-slate-800/60">
                    <p className="text-[10px] uppercase font-mono font-bold text-slate-500">
                      Key Verified Features:
                    </p>
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-2">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-900 border border-slate-800 text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700 hover:text-white border border-slate-700 transition-colors shadow-sm"
                    aria-label={`View ${project.title} GitHub repository`}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-colors shadow-sm"
                      aria-label={`View ${project.title} Live Demo`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                {/* View Details modal trigger */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-[#0d121d] rounded-3xl border border-slate-800">
            <p className="text-slate-400 text-sm">No projects matched your criteria.</p>
            <button
              onClick={() => {
                setActiveFilter("All");
                setSearchQuery("");
              }}
              className="mt-3 px-4 py-2 rounded-xl text-xs font-semibold text-violet-400 bg-slate-900 border border-slate-700"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Deep-Dive Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
