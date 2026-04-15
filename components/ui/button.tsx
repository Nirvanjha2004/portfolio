"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "outline" | "primary";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const variants = {
  default: "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700",
  ghost: "bg-transparent hover:bg-slate-800/60 text-slate-400 hover:text-slate-200",
  outline: "bg-transparent border border-slate-700 hover:border-blue-500/50 text-slate-300 hover:text-blue-400",
  primary: "bg-blue-600 hover:bg-blue-500 text-white border border-blue-500",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

export function Button({ variant = "default", size = "md", children, className, ...props }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer",
        variants[variant],
        sizes[size],
        className
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
