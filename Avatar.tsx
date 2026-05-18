"use client";
import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  label?: string;
}

export default function ProgressBar({ value, max = 100, color, showLabel = true, size = "md", label }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const heightMap = { sm: "h-1", md: "h-1.5", lg: "h-2.5" };

  const getColor = (p: number) => {
    if (color) return color;
    if (p >= 80) return "linear-gradient(90deg, #10b981, #06b6d4)";
    if (p >= 50) return "linear-gradient(90deg, #6366f1, #8b5cf6)";
    if (p >= 25) return "linear-gradient(90deg, #f59e0b, #f97316)";
    return "linear-gradient(90deg, #ef4444, #f97316)";
  };

  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-[12px] text-gray-500">{label}</span>}
          {showLabel && <span className="text-[12px] font-semibold text-gray-700 ml-auto">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-surface-200 rounded-full overflow-hidden ${heightMap[size]}`}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: getColor(pct) }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        />
      </div>
    </div>
  );
}
