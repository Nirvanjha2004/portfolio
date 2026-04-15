"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, LayoutDashboard, Boxes, GitCommit, BarChart3, Mail, ExternalLink, GitFork, Link } from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

const commands = [
  { id: "overview", label: "Go to Overview", icon: LayoutDashboard, category: "Navigation", section: "overview" },
  { id: "services", label: "Go to Services", icon: Boxes, category: "Navigation", section: "services" },
  { id: "commits", label: "Go to Commits", icon: GitCommit, category: "Navigation", section: "commits" },
  { id: "metrics", label: "Go to Metrics", icon: BarChart3, category: "Navigation", section: "metrics" },
  { id: "contact", label: "Go to Contact", icon: Mail, category: "Navigation", section: "contact" },
  { id: "github", label: "Open GitHub", icon: GitFork, category: "Links", section: null, href: "https://github.com/nirvan" },
  { id: "linkedin", label: "Open LinkedIn", icon: Link, category: "Links", section: null, href: "https://linkedin.com/in/nirvan" },
  { id: "resume", label: "Download Resume", icon: ExternalLink, category: "Links", section: null, href: "#" },
];

export function CommandPalette({ open, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") setSelected((s) => Math.min(s + 1, filtered.length - 1));
      if (e.key === "ArrowUp") setSelected((s) => Math.max(s - 1, 0));
      if (e.key === "Enter" && filtered[selected]) {
        const cmd = filtered[selected];
        if (cmd.section) { onNavigate(cmd.section); onClose(); }
        else if (cmd.href) { window.open(cmd.href, "_blank"); onClose(); }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, selected, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50 px-4"
          >
            <div className="bg-[#0f1117] border border-[#1e2433] rounded-2xl overflow-hidden shadow-2xl">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1e2433]">
                <Search className="w-4 h-4 text-slate-500 shrink-0" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search commands..."
                  className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-600 focus:outline-none font-mono"
                />
                <kbd className="text-[10px] text-slate-600 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 font-mono">ESC</kbd>
              </div>

              {/* Results */}
              <div className="py-2 max-h-72 overflow-y-auto">
                {filtered.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-slate-600 font-mono">No commands found</div>
                ) : (
                  filtered.map((cmd, i) => {
                    const Icon = cmd.icon;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => {
                          if (cmd.section) { onNavigate(cmd.section); onClose(); }
                          else if (cmd.href) { window.open(cmd.href, "_blank"); onClose(); }
                        }}
                        onMouseEnter={() => setSelected(i)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                          selected === i ? "bg-blue-500/10 text-blue-400" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${selected === i ? "text-blue-400" : "text-slate-600"}`} />
                        <span>{cmd.label}</span>
                        <span className="ml-auto text-[10px] text-slate-600 font-mono">{cmd.category}</span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-2 border-t border-[#1e2433] flex items-center gap-4 text-[10px] text-slate-600 font-mono">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
