"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "blue" | "purple" | "green" | "none";
  onClick?: () => void;
}

export function Card({ children, className, hover = false, glow = "none", onClick }: CardProps) {
  const glowClass = {
    blue: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30",
    purple: "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:border-purple-500/30",
    green: "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] hover:border-green-500/30",
    none: "",
  };

  return (
    <motion.div
      whileHover={hover ? { y: -2, scale: 1.005 } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-[#1e2433] bg-[#0f1117] p-5 transition-all duration-300",
        hover && "cursor-pointer",
        glow !== "none" && glowClass[glow],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
