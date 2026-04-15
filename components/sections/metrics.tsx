"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LiveIndicator } from "@/components/ui/live-indicator";
import { techStackData, leetcodeStats, githubStats } from "@/lib/data";
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";
import { Trophy, GitBranch, Activity, Cpu, MemoryStick } from "lucide-react";

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.08 } } },
  item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } },
};

function generateLoad() {
  return Array.from({ length: 20 }, (_, i) => ({
    t: i,
    cpu: Math.floor(15 + Math.random() * 45),
    mem: Math.floor(35 + Math.random() * 30),
    rps: Math.floor(80 + Math.random() * 220),
  }));
}

export function Metrics() {
  const [loadData, setLoadData] = useState(generateLoad());

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadData((prev) => {
        const next = [...prev.slice(1), {
          t: prev[prev.length - 1].t + 1,
          cpu: Math.floor(15 + Math.random() * 45),
          mem: Math.floor(35 + Math.random() * 30),
          rps: Math.floor(80 + Math.random() * 220),
        }];
        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const tooltipStyle = {
    backgroundColor: "#0f1117",
    border: "1px solid #1e2433",
    borderRadius: "8px",
    fontSize: "11px",
    fontFamily: "monospace",
    color: "#e2e8f0",
  };

  return (
    <motion.div variants={stagger.container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={stagger.item}>
        <h2 className="text-xl font-bold text-white">Metrics</h2>
        <p className="text-sm text-slate-500 font-mono mt-0.5">Performance · Stats · System Load</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={stagger.item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card hover glow="purple">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-slate-500 font-mono">LeetCode</span>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{leetcodeStats.solved}</div>
          <div className="text-xs text-slate-500 mt-1">Problems Solved</div>
          <div className="flex gap-2 mt-3">
            <Badge variant="success" className="text-[10px]">E: {leetcodeStats.easy}</Badge>
            <Badge variant="warning" className="text-[10px]">M: {leetcodeStats.medium}</Badge>
            <Badge variant="error" className="text-[10px]">H: {leetcodeStats.hard}</Badge>
          </div>
        </Card>

        <Card hover glow="blue">
          <div className="flex items-center gap-2 mb-3">
            <GitBranch className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-500 font-mono">GitHub</span>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{githubStats.contributions}</div>
          <div className="text-xs text-slate-500 mt-1">Contributions (2024)</div>
          <div className="flex gap-2 mt-3">
            <Badge variant="info" className="text-[10px]">⭐ {githubStats.stars}</Badge>
            <Badge variant="outline" className="text-[10px]">{githubStats.repos} repos</Badge>
          </div>
        </Card>

        <Card hover glow="green">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-xs text-slate-500 font-mono">Streak</span>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{leetcodeStats.streak}</div>
          <div className="text-xs text-slate-500 mt-1">Day Streak 🔥</div>
          <div className="mt-3">
            <Badge variant="success" className="text-[10px]">{leetcodeStats.ranking}</Badge>
          </div>
        </Card>

        <Card hover glow="blue">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-slate-500 font-mono">System</span>
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {loadData[loadData.length - 1]?.cpu ?? 0}
            <span className="text-sm text-slate-400">%</span>
          </div>
          <div className="text-xs text-slate-500 mt-1">CPU Load</div>
          <div className="mt-3">
            <LiveIndicator status="live" label="live" />
          </div>
        </Card>
      </motion.div>

      {/* System Load Chart */}
      <motion.div variants={stagger.item}>
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-white">System Load</span>
            </div>
            <LiveIndicator status="live" label="live" />
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={loadData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" hide />
                <YAxis tick={{ fontSize: 10, fill: "#475569", fontFamily: "monospace" }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="cpu" stroke="#3b82f6" fill="url(#cpuGrad)" strokeWidth={1.5} dot={false} name="CPU %" />
                <Area type="monotone" dataKey="mem" stroke="#8b5cf6" fill="url(#memGrad)" strokeWidth={1.5} dot={false} name="MEM %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
              <div className="w-2 h-2 rounded-full bg-blue-500" /> CPU
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
              <div className="w-2 h-2 rounded-full bg-purple-500" /> Memory
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tech Stack + RPS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={stagger.item}>
          <Card className="h-full">
            <div className="flex items-center gap-2 mb-4">
              <MemoryStick className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Tech Stack Usage</span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={techStackData} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 10 }}>
                  <XAxis type="number" hide domain={[0, 100]} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8", fontFamily: "monospace" }} width={80} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Proficiency"]} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {techStackData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={stagger.item}>
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">Requests / sec</span>
              </div>
              <LiveIndicator status="live" label="live" />
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={loadData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                  <XAxis dataKey="t" hide />
                  <YAxis tick={{ fontSize: 10, fill: "#475569", fontFamily: "monospace" }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} rps`, "Requests"]} />
                  <Line
                    type="monotone"
                    dataKey="rps"
                    stroke="#22c55e"
                    strokeWidth={1.5}
                    dot={false}
                    name="RPS"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs font-mono text-slate-500">
              <span>avg: ~{Math.round(loadData.reduce((a, b) => a + b.rps, 0) / loadData.length)} rps</span>
              <span>peak: {Math.max(...loadData.map((d) => d.rps))} rps</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
