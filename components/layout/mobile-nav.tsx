"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Boxes, GitCommit, BarChart3, Mail } from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "services", label: "Services", icon: Boxes },
  { id: "commits", label: "Commits", icon: GitCommit },
  { id: "metrics", label: "Metrics", icon: BarChart3 },
  { id: "contact", label: "Contact", icon: Mail },
];

interface MobileNavProps {
  active: string;
  onNavigate: (id: string) => void;
}

export function MobileNav({ active, onNavigate }: MobileNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#080b12]/95 backdrop-blur-md border-t border-[#1e2433] z-40 lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all cursor-pointer",
                isActive ? "text-blue-400" : "text-slate-600"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-mono">{item.label}</span>
              {isActive && (
                <motion.div layoutId="mobile-indicator" className="w-1 h-1 rounded-full bg-blue-400" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
