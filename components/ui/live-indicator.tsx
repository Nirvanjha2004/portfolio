"use client";
import { cn } from "@/lib/utils";

interface LiveIndicatorProps {
  status?: "live" | "idle" | "error";
  label?: string;
  className?: string;
}

const statusConfig = {
  live: { dot: "bg-green-400", ring: "bg-green-400/30", text: "text-green-400" },
  idle: { dot: "bg-yellow-400", ring: "bg-yellow-400/30", text: "text-yellow-400" },
  error: { dot: "bg-red-400", ring: "bg-red-400/30", text: "text-red-400" },
};

export function LiveIndicator({ status = "live", label, className }: LiveIndicatorProps) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative flex h-2 w-2">
        <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", config.ring)} />
        <span className={cn("relative inline-flex rounded-full h-2 w-2", config.dot)} />
      </span>
      {label && <span className={cn("text-xs font-mono", config.text)}>{label}</span>}
    </span>
  );
}
