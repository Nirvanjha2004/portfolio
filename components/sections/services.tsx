"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LiveIndicator } from "@/components/ui/live-indicator";
import { ProjectModal } from "./project-modal";
import { projects } from "@/lib/data";
import { Terminal, ExternalLink, Filter } from "lucide-react";

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.07 } } },
  item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } },
};

type Filter = "all" | "running" | "in-progress";

export function Services() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = projects.filter((p) => filter === "all" || p.status === filter);

  return (
    <motion.div variants={stagger.container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={stagger.item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Services</h2>
          <p className="text-sm text-slate-500 font-mono mt-0.5">
            {projects.filter((p) => p.status === "running").length} running ·{" "}
            {projects.filter((p) => p.status === "in-progress").length} in progress
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          {(["all", "running", "in-progress"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                filter === f
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "text-slate-500 hover:text-slate-300 border border-transparent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div variants={stagger.container} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((project) => (
          <motion.div key={project.id} variants={stagger.item}>
            <Card
              hover
              glow={project.status === "running" ? "green" : "blue"}
              className="h-full flex flex-col group"
              onClick={() => setSelected(project)}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg bg-slate-800/60 group-hover:bg-slate-700/60 transition-colors">
                  <Terminal className="w-4 h-4 text-blue-400" />
                </div>
                <Badge variant={project.status === "running" ? "success" : "warning"}>
                  {project.status === "running" ? (
                    <><LiveIndicator status="live" /> Running</>
                  ) : (
                    "◐ In Progress"
                  )}
                </Badge>
              </div>

              {/* Name & Description */}
              <h3 className="text-sm font-semibold text-white mb-1.5">{project.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed flex-1 mb-4">{project.description}</p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>
                ))}
              </div>

              {/* Stats */}
              {project.status === "running" && (
                <div className="flex gap-3 mb-4 text-[10px] font-mono">
                  <span className="text-green-400">↑ {project.uptime}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-blue-400">{project.requests}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 mt-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 justify-center text-[11px]"
                  onClick={(e) => { e.stopPropagation(); setSelected(project); }}
                >
                  <Terminal className="w-3 h-3" />
                  View Logs
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 justify-center text-[11px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-3 h-3" />
                  Open Repo
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </motion.div>
  );
}
