"use client";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LiveIndicator } from "@/components/ui/live-indicator";
import { activityFeed, projects } from "@/lib/data";
import { Boxes, Trophy, Activity, Target, Rocket, Wrench, Zap, Bug, CheckCircle2, AlertCircle, XCircle } from "lucide-react";

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.08 } } },
  item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } },
};

function TypingText({ text }: { text: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center gap-0"
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.04, duration: 0.1 }}
        >
          {char}
        </motion.span>
      ))}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="ml-0.5 inline-block w-0.5 h-5 bg-blue-400"
      />
    </motion.span>
  );
}

const activityIcons: Record<string, React.ReactNode> = {
  deploy: <Rocket className="w-3.5 h-3.5 text-blue-400" />,
  perf: <Zap className="w-3.5 h-3.5 text-yellow-400" />,
  feature: <Wrench className="w-3.5 h-3.5 text-purple-400" />,
  fix: <Bug className="w-3.5 h-3.5 text-green-400" />,
  wip: <Activity className="w-3.5 h-3.5 text-yellow-400" />,
  test: <Target className="w-3.5 h-3.5 text-red-400" />,
};

const statusIcon: Record<string, React.ReactNode> = {
  success: <CheckCircle2 className="w-3 h-3 text-green-400" />,
  warning: <AlertCircle className="w-3 h-3 text-yellow-400" />,
  error: <XCircle className="w-3 h-3 text-red-400" />,
};

export function Overview() {
  const runningProjects = projects.filter((p) => p.status === "running").length;

  return (
    <motion.div
      variants={stagger.container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={stagger.item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-white">
              <TypingText text="Backend Engineer" />
            </h1>
          </div>
          <p className="text-slate-500 text-sm font-mono">Systems Enthusiast · Distributed Systems · DSA</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="success">
            <LiveIndicator status="live" />
            Building in Public 🚀
          </Badge>
          <Badge variant="info">Open to Work</Badge>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={stagger.item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card hover glow="blue" className="col-span-1">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Boxes className="w-4 h-4 text-blue-400" />
            </div>
            <Badge variant="success">+2 this month</Badge>
          </div>
          <div className="text-3xl font-bold text-white font-mono">{runningProjects}</div>
          <div className="text-xs text-slate-500 mt-1">Active Services</div>
        </Card>

        <Card hover glow="purple" className="col-span-1">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Trophy className="w-4 h-4 text-purple-400" />
            </div>
            <Badge variant="info">Top 8%</Badge>
          </div>
          <div className="text-3xl font-bold text-white font-mono">347</div>
          <div className="text-xs text-slate-500 mt-1">Problems Solved</div>
        </Card>

        <Card hover glow="green" className="col-span-1">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-green-500/10">
              <Activity className="w-4 h-4 text-green-400" />
            </div>
            <LiveIndicator status="live" label="live" />
          </div>
          <div className="text-3xl font-bold text-white font-mono">99.99<span className="text-lg text-slate-400">%</span></div>
          <div className="text-xs text-slate-500 mt-1">System Uptime</div>
        </Card>

        <Card hover glow="blue" className="col-span-1">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-yellow-500/10">
              <Target className="w-4 h-4 text-yellow-400" />
            </div>
          </div>
          <div className="text-sm font-bold text-white leading-tight">Scalable Auth &amp; Distributed Systems</div>
          <div className="text-xs text-slate-500 mt-1">Current Focus</div>
        </Card>
      </motion.div>

      {/* Activity Feed + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity Feed */}
        <motion.div variants={stagger.item} className="lg:col-span-2">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-white">Activity Feed</span>
              </div>
              <LiveIndicator status="live" label="live" />
            </div>
            <div className="space-y-1">
              {activityFeed.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800/40 transition-colors group"
                >
                  <div className="p-1.5 rounded-lg bg-slate-800/60 group-hover:bg-slate-700/60 transition-colors">
                    {activityIcons[item.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-300 font-mono truncate">{item.action}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {statusIcon[item.status]}
                    <span className="text-[10px] text-slate-600 font-mono">{item.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Info */}
        <motion.div variants={stagger.item} className="space-y-4">
          <Card>
            <div className="text-xs text-slate-500 font-mono mb-3 uppercase tracking-widest">Stack Overview</div>
            <div className="space-y-2.5">
              {[
                { label: "Node.js / TypeScript", pct: 85, color: "bg-green-500" },
                { label: "React / Next.js", pct: 75, color: "bg-blue-500" },
                { label: "Redis / PostgreSQL", pct: 70, color: "bg-purple-500" },
                { label: "Python / FastAPI", pct: 60, color: "bg-yellow-500" },
                { label: "Go", pct: 45, color: "bg-cyan-500" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-400 font-mono">{s.label}</span>
                    <span className="text-slate-500 font-mono">{s.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${s.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.pct}%` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="text-xs text-slate-500 font-mono mb-3 uppercase tracking-widest">System Info</div>
            <div className="space-y-2">
              {[
                { key: "Region", val: "ap-south-1" },
                { key: "Runtime", val: "Node 20 LTS" },
                { key: "Deployments", val: "24 total" },
                { key: "Avg Latency", val: "12ms" },
                { key: "Error Rate", val: "0.01%" },
              ].map((row) => (
                <div key={row.key} className="flex justify-between text-xs">
                  <span className="text-slate-600 font-mono">{row.key}</span>
                  <span className="text-slate-300 font-mono">{row.val}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
