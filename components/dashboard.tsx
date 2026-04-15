"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { CommandPalette } from "@/components/command-palette";
import { Overview } from "@/components/sections/overview";
import { Services } from "@/components/sections/services";
import { Commits } from "@/components/sections/commits";
import { Metrics } from "@/components/sections/metrics";
import { Contact } from "@/components/sections/contact";

type Section = "overview" | "services" | "commits" | "metrics" | "contact";

const sections: Record<Section, React.ReactNode> = {
  overview: <Overview />,
  services: <Services />,
  commits: <Commits />,
  metrics: <Metrics />,
  contact: <Contact />,
};

export function Dashboard() {
  const [active, setActive] = useState<Section>("overview");
  const [cmdOpen, setCmdOpen] = useState(false);

  // Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const navigate = (id: string) => setActive(id as Section);

  return (
    <div className="min-h-screen bg-[#0a0a0f] grid-bg">
      {/* Sidebar — desktop only */}
      <div className="hidden lg:block">
        <Sidebar active={active} onNavigate={navigate} onCommandPalette={() => setCmdOpen(true)} />
      </div>

      {/* Main content */}
      <main className="lg:ml-56 min-h-screen pb-20 lg:pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {sections[active]}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Nav */}
      <MobileNav active={active} onNavigate={navigate} />

      {/* Command Palette */}
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} onNavigate={navigate} />
    </div>
  );
}
