"use client";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color?: string;
  subtitle?: string;
  index?: number;
}

export default function StatCard({ title, value, change, icon, color = "#6366f1", subtitle, index = 0 }: StatCardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;
  const isNeutral = change === 0;

  return (
    <motion.div
      className="stat-card shadow-card hover:shadow-card-hover transition-all duration-200 cursor-default"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}18` }}
        >
          <span style={{ color }}>{icon}</span>
        </div>
        {change !== undefined && (
          <div className={cn(
            "flex items-center gap-0.5 text-[12px] font-semibold rounded-full px-2 py-0.5",
            isPositive && "text-emerald-600 bg-emerald-50",
            isNegative && "text-red-500 bg-red-50",
            isNeutral && "text-gray-500 bg-gray-100",
          )}>
            {isPositive && <TrendingUp size={11} />}
            {isNegative && <TrendingDown size={11} />}
            {isNeutral && <Minus size={11} />}
            <span>{isPositive ? "+" : ""}{change}{typeof change === "number" && Math.abs(change) < 20 && !String(change).includes("%") ? "%" : ""}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-[26px] font-bold text-gray-900 leading-none tracking-tight">{value}</p>
        <p className="text-[13px] text-gray-500 mt-1.5 font-medium">{title}</p>
        {subtitle && <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
    </motion.div>
  );
}
