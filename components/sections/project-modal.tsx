"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, GitBranch, Layers, Zap, ExternalLink, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type projects } from "@/lib/data";

type Project = (typeof projects)[number];

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-[#0f1117] border border-[#1e2433] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto pointer-events-auto shadow-2xl">
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-[#1e2433]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Terminal className="w-4 h-4 text-blue-400" />
                    <h2 className="text-lg font-bold text-white">{project.name}</h2>
                    <Badge variant={project.status === "running" ? "success" : "warning"}>
                      {project.status === "running" ? "● Running" : "◐ In Progress"}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-400">{project.description}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Architecture */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-semibold text-white">Architecture</span>
                  </div>
                  <div className="bg-[#080b12] border border-[#1e2433] rounded-xl p-4 font-mono text-xs text-slate-300 leading-relaxed">
                    {project.architecture}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <GitBranch className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-white">Tech Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="info">{t}</Badge>
                    ))}
                  </div>
                </div>

                {/* Key Challenges */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-semibold text-white">Key Challenges</span>
                  </div>
                  <ul className="space-y-2">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-yellow-500 font-mono mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}.</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Scaling Decisions */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-green-400" />
                    <span className="text-sm font-semibold text-white">Scaling Decisions</span>
                  </div>
                  <ul className="space-y-2">
                    {project.scalingDecisions.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-green-500 font-mono mt-0.5 shrink-0">→</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats */}
                {project.status === "running" && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#080b12] border border-[#1e2433] rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-green-400 font-mono">{project.uptime}</div>
                      <div className="text-xs text-slate-500">Uptime</div>
                    </div>
                    <div className="bg-[#080b12] border border-[#1e2433] rounded-xl p-3 text-center">
                      <div className="text-lg font-bold text-blue-400 font-mono">{project.requests}</div>
                      <div className="text-xs text-slate-500">Throughput</div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button variant="primary" size="sm" className="flex-1 justify-center">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Repo
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 justify-center">
                    <Terminal className="w-3.5 h-3.5" />
                    View Logs
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
