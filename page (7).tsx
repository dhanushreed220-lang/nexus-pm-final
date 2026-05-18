"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Filter, Grid3X3, List, SlidersHorizontal, Download } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import ProjectCard from "@/components/ui/ProjectCard";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import { PROJECTS, EMPLOYEES } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const STATUS_FILTERS = ["All", "Active", "Review", "On Hold", "Completed"];
const PRIORITY_FILTERS = ["All", "Critical", "High", "Medium", "Low"];

const statusVariant: Record<string, "success" | "warning" | "info" | "purple" | "gray" | "danger"> = {
  active: "success",
  review: "info",
  "on-hold": "warning",
  completed: "gray",
  critical: "danger",
  high: "danger",
  medium: "warning",
  low: "info",
};

export default function ProjectsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PROJECTS.filter(p => {
    const matchStatus = statusFilter === "All" || p.status === statusFilter.toLowerCase().replace(" ", "-");
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <AppLayout title="Projects" subtitle={`${PROJECTS.length} total projects`}>
      {/* Stats bar */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Projects", value: PROJECTS.length, color: "#6366f1" },
          { label: "Active", value: PROJECTS.filter(p => p.status === "active").length, color: "#10b981" },
          { label: "In Review", value: PROJECTS.filter(p => p.status === "review").length, color: "#06b6d4" },
          { label: "On Hold", value: PROJECTS.filter(p => p.status === "on-hold").length, color: "#f59e0b" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="card p-4 flex items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl font-bold" style={{ background: `${stat.color}15`, color: stat.color }}>
              {stat.value}
            </div>
            <p className="text-[13px] text-gray-600 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-64">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-8 text-[13px] py-2"
          />
        </div>
        <div className="flex items-center gap-1.5 bg-white border border-surface-200 rounded-lg p-1">
          {STATUS_FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all ${
                statusFilter === f
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-surface-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button className="btn btn-secondary text-[12px] py-1.5">
            <Download size={13} />
            Export
          </button>
          <div className="flex items-center bg-white border border-surface-200 rounded-lg p-1 gap-1">
            <button onClick={() => setView("grid")} className={`p-1.5 rounded-md transition-colors ${view === "grid" ? "bg-surface-100 text-brand-600" : "text-gray-400 hover:text-gray-600"}`}>
              <Grid3X3 size={14} />
            </button>
            <button onClick={() => setView("list")} className={`p-1.5 rounded-md transition-colors ${view === "list" ? "bg-surface-100 text-brand-600" : "text-gray-400 hover:text-gray-600"}`}>
              <List size={14} />
            </button>
          </div>
          <button className="btn btn-primary text-[12px] py-1.5">
            <Plus size={13} />
            New Project
          </button>
        </div>
      </div>

      {/* Projects grid/list */}
      {view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-100">
                {["Project", "Client", "Status", "Priority", "Progress", "Budget", "Team", "Due Date"].map(h => (
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((project, i) => {
                const teamMembers = project.team.slice(0, 3).map(id => EMPLOYEES.find(e => e.id === id)).filter(Boolean);
                return (
                  <motion.tr
                    key={project.id}
                    className="table-row cursor-pointer"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[11px] font-bold" style={{ background: project.color }}>
                          {project.name[0]}
                        </div>
                        <div>
                          <p className="text-[13px] font-semibold text-gray-900">{project.name}</p>
                          <p className="text-[10px] text-gray-400">{project.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-gray-600">{project.client}</td>
                    <td className="px-4 py-3"><Badge variant={statusVariant[project.status] || "gray"} dot>{project.status}</Badge></td>
                    <td className="px-4 py-3"><Badge variant={statusVariant[project.priority] || "gray"}>{project.priority}</Badge></td>
                    <td className="px-4 py-3 w-32">
                      <div className="flex items-center gap-2">
                        <ProgressBar value={project.progress} showLabel={false} size="sm" color={project.color} />
                        <span className="text-[11px] font-semibold text-gray-600 flex-shrink-0">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-gray-600">{formatCurrency(project.budget)}</td>
                    <td className="px-4 py-3">
                      <div className="flex -space-x-1">
                        {teamMembers.map(m => m && <Avatar key={m.id} src={m.avatar} name={m.name} size={22} />)}
                        {project.team.length > 3 && (
                          <div className="w-5.5 h-5.5 rounded-full bg-surface-200 border border-white flex items-center justify-center text-[9px] text-gray-500 font-bold">+{project.team.length - 3}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-gray-500">
                      {new Date(project.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-400 text-[13px]">No projects match your filters</div>
          )}
        </div>
      )}
    </AppLayout>
  );
}
