"use client";
import { motion } from "framer-motion";
import { Calendar, Users, MessageSquare, Paperclip, MoreHorizontal } from "lucide-react";
import ProgressBar from "./ProgressBar";
import Badge from "./Badge";
import Avatar from "./Avatar";
import { EMPLOYEES } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    description: string;
    client: string;
    status: string;
    priority: string;
    progress: number;
    budget: number;
    spent: number;
    startDate: string;
    endDate: string;
    team: string[];
    tasks: { total: number; done: number; inProgress: number; todo: number };
    color: string;
    category: string;
    tags: string[];
  };
  index?: number;
}

const statusVariant: Record<string, "success" | "warning" | "info" | "purple" | "gray" | "danger"> = {
  active: "success",
  review: "info",
  "on-hold": "warning",
  completed: "gray",
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const teamMembers = project.team.slice(0, 4).map(id => EMPLOYEES.find(e => e.id === id)).filter(Boolean);
  const daysLeft = Math.ceil((new Date(project.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <motion.div
      className="card p-5 cursor-pointer group"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -2 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-[13px]"
            style={{ background: project.color }}
          >
            {project.name[0]}
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-gray-900 leading-tight group-hover:text-brand-600 transition-colors">{project.name}</h3>
            <p className="text-[11px] text-gray-400 mt-0.5">{project.client}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={statusVariant[project.status] || "gray"} dot>
            {project.status === "active" ? "Active" : project.status === "review" ? "Review" : project.status === "on-hold" ? "On Hold" : project.status}
          </Badge>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center rounded hover:bg-surface-100">
            <MoreHorizontal size={14} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-[12px] text-gray-500 line-clamp-2 mb-4 leading-relaxed">{project.description}</p>

      {/* Progress */}
      <div className="mb-4">
        <ProgressBar value={project.progress} size="md" color={project.color} />
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[11px] text-gray-400">{project.tasks.done} of {project.tasks.total} tasks done</span>
          <span className="text-[11px] font-semibold text-gray-600">{project.progress}%</span>
        </div>
      </div>

      {/* Budget */}
      <div className="flex items-center justify-between py-3 border-y border-surface-100 mb-4">
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Budget</p>
          <p className="text-[13px] font-semibold text-gray-800">{formatCurrency(project.budget)}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Spent</p>
          <p className="text-[13px] font-semibold text-gray-800">{formatCurrency(project.spent)}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Due in</p>
          <p className={`text-[13px] font-semibold ${daysLeft < 30 ? "text-red-500" : daysLeft < 60 ? "text-amber-500" : "text-gray-800"}`}>
            {daysLeft > 0 ? `${daysLeft}d` : "Overdue"}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tags.map(tag => (
          <span key={tag} className="text-[10px] px-2 py-0.5 bg-surface-100 text-gray-500 rounded-full font-medium">{tag}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {teamMembers.map((member, i) => member && (
            <Avatar key={member.id} src={member.avatar} name={member.name} size={24} />
          ))}
          {project.team.length > 4 && (
            <div className="w-6 h-6 rounded-full bg-surface-200 border border-white flex items-center justify-center text-[9px] text-gray-500 font-semibold">
              +{project.team.length - 4}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 text-[11px] text-gray-400">
          <span className="flex items-center gap-1"><Calendar size={11} />{new Date(project.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
        </div>
      </div>
    </motion.div>
  );
}
