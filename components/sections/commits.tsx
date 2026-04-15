"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { commits } from "@/lib/data";
import { GitCommit, GitBranch, Plus, Minus, ChevronDown } from "lucide-react";

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.05 } } },
  item: { hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.3 } } },
};

const branches = ["main", "dev", "experimental"] as const;
type Branch = (typeof branches)[number];

const branchColors: Record<Branch, string> = {
  main: "text-green-400",
  dev: "text-blue-400",
  experimental: "text-purple-400",
};

const commitTypeColors: Record<string, string> = {
  feat: "text-green-400",
  fix: "text-red-400",
  refactor: "text-blue-400",
  perf: "text-yellow-400",
  docs: "text-purple-400",
  test: "text-cyan-400",
  chore: "text-slate-400",
};

function parseCommit(message: string) {
  const match = message.match(/^(\w+)(\(.+?\))?:\s(.+)$/);
  if (match) return { type: match[1], scope: match[2], rest: match[3] };
  return { type: null, scope: null, rest: message };
}

export function Commits() {
  const [activeBranch, setActiveBranch] = useState<Branch>("main");
  const [branchOpen, setBranchOpen] = useState(false);

  const filtered = activeBranch === "main"
    ? commits
    : commits.filter((c) => c.branch === activeBranch);

  return (
    <motion.div variants={stagger.container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={stagger.item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Commit History</h2>
          <p className="text-sm text-slate-500 font-mono mt-0.5">{filtered.length} commits · nirvan/portfolio</p>
        </div>

        {/* Branch Selector */}
        <div className="relative">
          <button
            onClick={() => setBranchOpen(!branchOpen)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0f1117] border border-[#1e2433] hover:border-blue-500/30 text-sm transition-all cursor-pointer"
          >
            <GitBranch className={`w-3.5 h-3.5 ${branchColors[activeBranch]}`} />
            <span className={`font-mono text-xs ${branchColors[activeBranch]}`}>{activeBranch}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${branchOpen ? "rotate-180" : ""}`} />
          </button>
          {branchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-full mt-1 bg-[#0f1117] border border-[#1e2433] rounded-xl overflow-hidden z-10 min-w-[140px]"
            >
              {branches.map((b) => (
                <button
                  key={b}
                  onClick={() => { setActiveBranch(b); setBranchOpen(false); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-mono hover:bg-slate-800/60 transition-colors cursor-pointer ${
                    activeBranch === b ? branchColors[b] : "text-slate-400"
                  }`}
                >
                  <GitBranch className="w-3 h-3" />
                  {b}
                  {activeBranch === b && <span className="ml-auto text-[10px]">✓</span>}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Commit Log */}
      <motion.div variants={stagger.item}>
        <Card className="overflow-hidden p-0">
          {/* Log Header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-[#1e2433] bg-[#080b12]">
            <GitCommit className="w-4 h-4 text-slate-500" />
            <span className="text-xs text-slate-500 font-mono">commit log</span>
            <span className="ml-auto text-xs text-slate-600 font-mono">{filtered.length} commits</span>
          </div>

          {/* Commits */}
          <div className="divide-y divide-[#1e2433]">
            {filtered.map((commit, i) => {
              const parsed = parseCommit(commit.message);
              return (
                <motion.div
                  key={commit.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-4 px-5 py-4 hover:bg-slate-800/20 transition-colors group"
                >
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center mt-1 shrink-0">
                    <div className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-blue-400 transition-colors" />
                    {i < filtered.length - 1 && <div className="w-px flex-1 bg-[#1e2433] mt-1 min-h-[20px]" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      {parsed.type && (
                        <span className={`text-xs font-mono font-bold ${commitTypeColors[parsed.type] ?? "text-slate-400"}`}>
                          {parsed.type}
                        </span>
                      )}
                      {parsed.scope && (
                        <span className="text-xs font-mono text-slate-600">{parsed.scope}</span>
                      )}
                      <span className="text-xs text-slate-300 font-mono">{parsed.rest}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-mono text-slate-600">
                      <span className="text-slate-500">{commit.author}</span>
                      <span>·</span>
                      <span>{commit.time}</span>
                      <span>·</span>
                      <Badge variant={commit.branch === "main" ? "success" : commit.branch === "dev" ? "info" : "warning"} className="text-[9px] py-0">
                        {commit.branch}
                      </Badge>
                    </div>
                  </div>

                  {/* Right side */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1 text-[10px] font-mono">
                      <Plus className="w-3 h-3 text-green-400" />
                      <span className="text-green-400">{commit.additions}</span>
                      <Minus className="w-3 h-3 text-red-400 ml-1" />
                      <span className="text-red-400">{commit.deletions}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-600 bg-slate-800/60 px-2 py-0.5 rounded">
                      {commit.id}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
