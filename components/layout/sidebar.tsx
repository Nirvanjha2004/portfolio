"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LiveIndicator } from "@/components/ui/live-indicator";
import {
  LayoutDashboard,
  Boxes,
  GitCommit,
  BarChart3,
  Mail,
  Terminal,
  Cpu,
  Command,
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "services", label: "Services", icon: Boxes },
  { id: "commits", label: "Commits", icon: GitCommit },
  { id: "metrics", label: "Metrics", icon: BarChart3 },
  { id: "contact", label: "Contact", icon: Mail },
];

interface SidebarProps {
  active: string;
  onNavigate: (id: string) => void;
  onCommandPalette: () => void;
}

export function Sidebar({ active, onNavigate, onCommandPalette }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed left-0 top-0 h-full w-56 bg-[#080b12] border-r border-[#1e2433] flex flex-col z-40"
    >
      {/* Logo */}
      <div className="p-5 border-b border-[#1e2433]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-tight">Nirvan.dev</div>
            <div className="text-[10px] text-slate-500 font-mono">v2.0.0</div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="px-4 py-3 border-b border-[#1e2433]">
        <LiveIndicator status="live" label="All systems operational" />
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        <div className="text-[10px] text-slate-600 font-mono uppercase tracking-widest px-2 mb-3">Navigation</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 cursor-pointer",
                isActive
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-blue-400" : "text-slate-600")} />
              <span className={isActive ? "font-medium" : ""}>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-[#1e2433] space-y-2">
        <button
          onClick={onCommandPalette}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 transition-all cursor-pointer"
        >
          <Command className="w-3.5 h-3.5" />
          <span>Command Palette</span>
          <span className="ml-auto font-mono text-[10px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">⌘K</span>
        </button>
        <div className="flex items-center gap-2 px-3 py-2">
          <Cpu className="w-3.5 h-3.5 text-slate-600" />
          <div className="flex-1">
            <div className="text-[10px] text-slate-600 font-mono">API Latency</div>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-500 rounded-full"
                  initial={{ width: "15%" }}
                  animate={{ width: ["15%", "25%", "12%", "20%", "15%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <span className="text-[10px] text-green-400 font-mono">12ms</span>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
