"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LiveIndicator } from "@/components/ui/live-indicator";
import { Send, GitFork, Link, Mail, CheckCircle2, Terminal } from "lucide-react";

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.08 } } },
  item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } },
};

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <motion.div variants={stagger.container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={stagger.item}>
        <h2 className="text-xl font-bold text-white">Contact</h2>
        <p className="text-sm text-slate-500 font-mono mt-0.5">Open to opportunities · Let&apos;s build something</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <motion.div variants={stagger.item} className="lg:col-span-3">
          <Card>
            <div className="flex items-center gap-2 mb-5">
              <Terminal className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-white">Send Message</span>
              <LiveIndicator status="live" label="online" className="ml-auto" />
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <CheckCircle2 className="w-12 h-12 text-green-400 mb-4" />
                <div className="text-white font-semibold mb-1">Message Sent!</div>
                <div className="text-sm text-slate-500 font-mono">I&apos;ll get back to you within 24h</div>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-4 text-xs text-blue-400 hover:text-blue-300 font-mono cursor-pointer"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 font-mono mb-1.5">name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-[#080b12] border border-[#1e2433] rounded-xl px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 font-mono mb-1.5">email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-[#080b12] border border-[#1e2433] rounded-xl px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 font-mono mb-1.5">message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Hey Nirvan, I'd love to discuss..."
                    className="w-full bg-[#080b12] border border-[#1e2433] rounded-xl px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all resize-none font-mono"
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full justify-center"
                  disabled={loading}
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </Card>
        </motion.div>

        {/* Info */}
        <motion.div variants={stagger.item} className="lg:col-span-2 space-y-4">
          <Card>
            <div className="text-xs text-slate-500 font-mono mb-4 uppercase tracking-widest">Connect</div>
            <div className="space-y-3">
              <a
                href="https://github.com/nirvan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/50 transition-colors group cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-slate-700 transition-colors">
                  <GitFork className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <div className="text-sm text-slate-200 font-medium">GitHub</div>
                  <div className="text-xs text-slate-500 font-mono">@nirvan</div>
                </div>
                <Badge variant="outline" className="ml-auto text-[10px]">24 repos</Badge>
              </a>

              <a
                href="https://linkedin.com/in/nirvan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/50 transition-colors group cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
                  <Link className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-200 font-medium">LinkedIn</div>
                  <div className="text-xs text-slate-500 font-mono">in/nirvan</div>
                </div>
                <Badge variant="info" className="ml-auto text-[10px]">Connect</Badge>
              </a>

              <div className="flex items-center gap-3 p-3 rounded-xl">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Mail className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-200 font-medium">Email</div>
                  <div className="text-xs text-slate-500 font-mono">nirvan@example.com</div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="text-xs text-slate-500 font-mono mb-3 uppercase tracking-widest">Availability</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Status</span>
                <Badge variant="success">Open to Work</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Response Time</span>
                <span className="text-slate-300 font-mono">&lt; 24h</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Timezone</span>
                <span className="text-slate-300 font-mono">IST (UTC+5:30)</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Preferred</span>
                <span className="text-slate-300 font-mono">Backend / Full-stack</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
