"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus, Search, Filter, Calendar, MessageSquare,
  Paperclip, MoreHorizontal, Clock, Tag, User,
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import ProgressBar from "@/components/ui/ProgressBar";
import { TASKS, EMPLOYEES, PROJECTS } from "@/lib/data";

const COLUMNS = [
  { id: "todo", label: "To Do", color: "#a1a1aa", bg: "#f4f4f5" },
  { id: "in-progress", label: "In Progress", color: "#6366f1", bg: "#eef2ff" },
  { id: "review", label: "In Review", color: "#f59e0b", bg: "#fefce8" },
  { id: "done", label: "Done", color: "#10b981", bg: "#f0fdf4" },
];

const priorityColors: Record<string, string> = {
  critical: "#ef4444",
  high: "#f97316",
  medium: "#f59e0b",
  low: "#10b981",
};

export default function TasksPage() {
  const [view, setView] = useState<"kanban" | "list">("kanban");
  const [search, setSearch] = useState("");

  const filteredTasks = TASKS.filter(t =>
    !search || t.title.toLowerCase().includes(search.toLowerCase())
  );

  const getTasksByStatus = (status: string) =>
    filteredTasks.filter(t => t.status === status);

  return (
    <AppLayout title="Tasks" subtitle={`${TASKS.length} tasks across all projects`}>
      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative max-w-60">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-8 text-[13px] py-2"
          />
        </div>
        <button className="btn btn-secondary text-[12px] py-1.5">
          <Filter size={13} />
          Filter
        </button>
        <div className="flex items-center bg-white border border-surface-200 rounded-lg p-1 gap-1">
          {["kanban", "list"].map(v => (
            <button
              key={v}
              onClick={() => setView(v as any)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all capitalize ${view === v ? "bg-brand-600 text-white" : "text-gray-600"}`}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <button className="btn btn-primary text-[12px] py-1.5">
            <Plus size={13} />
            New Task
          </button>
        </div>
      </div>

      {view === "kanban" ? (
        /* Kanban board */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLUMNS.map(col => {
            const colTasks = getTasksByStatus(col.id);
            return (
              <motion.div
                key={col.id}
                className="flex-shrink-0 w-72"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: COLUMNS.indexOf(col) * 0.08 }}
              >
                {/* Column header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                    <span className="text-[13px] font-semibold text-gray-800">{col.label}</span>
                    <span className="text-[11px] font-bold text-gray-400 bg-surface-100 px-1.5 py-0.5 rounded-full">
                      {colTasks.length}
                    </span>
                  </div>
                  <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-200 transition-colors">
                    <Plus size={13} className="text-gray-400" />
                  </button>
                </div>

                {/* Cards */}
                <div className="space-y-2.5 min-h-24">
                  {colTasks.map((task, i) => {
                    const assignee = EMPLOYEES.find(e => e.id === task.assignee);
                    const project = PROJECTS.find(p => p.id === task.project);
                    const loggedPct = task.estimatedHours > 0 ? Math.min(100, (task.loggedHours / task.estimatedHours) * 100) : 0;
                    return (
                      <motion.div
                        key={task.id}
                        className="kanban-card"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ scale: 1.01 }}
                      >
                        {/* Priority stripe */}
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: priorityColors[task.priority] }} />
                            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: priorityColors[task.priority] }}>
                              {task.priority}
                            </span>
                          </div>
                          <button className="hover:bg-surface-100 rounded p-0.5 opacity-0 group-hover:opacity-100">
                            <MoreHorizontal size={12} className="text-gray-400" />
                          </button>
                        </div>

                        <p className="text-[13px] font-semibold text-gray-900 mb-1.5 leading-snug">{task.title}</p>

                        {/* Project tag */}
                        {project && (
                          <div className="flex items-center gap-1 mb-2.5">
                            <div className="w-3 h-3 rounded flex-shrink-0" style={{ background: project.color }} />
                            <span className="text-[10px] text-gray-500 truncate">{project.name}</span>
                          </div>
                        )}

                        {/* Tags */}
                        {task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2.5">
                            {task.tags.map(tag => (
                              <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-surface-100 text-gray-500 rounded-md">{tag}</span>
                            ))}
                          </div>
                        )}

                        {/* Time tracking */}
                        {task.estimatedHours > 0 && (
                          <div className="mb-2.5">
                            <ProgressBar value={loggedPct} showLabel={false} size="sm" />
                            <p className="text-[10px] text-gray-400 mt-0.5">{task.loggedHours}h / {task.estimatedHours}h logged</p>
                          </div>
                        )}

                        {/* Subtasks */}
                        {task.subtasks.length > 0 && (
                          <div className="text-[11px] text-gray-500 mb-2.5">
                            {task.subtasks.filter(s => s.done).length}/{task.subtasks.length} subtasks
                          </div>
                        )}

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-2 border-t border-surface-100">
                          <div className="flex items-center gap-2.5 text-gray-400 text-[11px]">
                            {task.comments > 0 && (
                              <span className="flex items-center gap-0.5">
                                <MessageSquare size={10} />{task.comments}
                              </span>
                            )}
                            {task.attachments > 0 && (
                              <span className="flex items-center gap-0.5">
                                <Paperclip size={10} />{task.attachments}
                              </span>
                            )}
                            <span className="flex items-center gap-0.5">
                              <Calendar size={10} />
                              {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          </div>
                          {assignee && <Avatar src={assignee.avatar} name={assignee.name} size={22} />}
                        </div>
                      </motion.div>
                    );
                  })}
                  {colTasks.length === 0 && (
                    <div className="text-center py-6 text-[12px] text-gray-400 border-2 border-dashed border-surface-200 rounded-xl">
                      No tasks
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* List view */
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-100">
                {["", "Task", "Project", "Assignee", "Priority", "Status", "Due Date", "Time"].map((h, i) => (
                  <th key={i} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task, i) => {
                const assignee = EMPLOYEES.find(e => e.id === task.assignee);
                const project = PROJECTS.find(p => p.id === task.project);
                const statusMap: Record<string, "success" | "warning" | "info" | "purple" | "gray" | "danger"> = {
                  done: "success",
                  review: "info",
                  "in-progress": "purple",
                  todo: "gray",
                };
                return (
                  <motion.tr
                    key={task.id}
                    className="table-row cursor-pointer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <td className="px-4 py-3">
                      <div className={`custom-checkbox ${task.status === "done" ? "checked" : ""}`}>
                        {task.status === "done" && <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className={`text-[13px] font-medium ${task.status === "done" ? "line-through text-gray-400" : "text-gray-900"}`}>{task.title}</p>
                      {task.tags.length > 0 && (
                        <div className="flex gap-1 mt-1">
                          {task.tags.slice(0, 2).map(t => (
                            <span key={t} className="text-[10px] px-1.5 py-0.5 bg-surface-100 text-gray-500 rounded">{t}</span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {project && (
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full" style={{ background: project.color }} />
                          <span className="text-[12px] text-gray-600">{project.name}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {assignee && (
                        <div className="flex items-center gap-2">
                          <Avatar src={assignee.avatar} name={assignee.name} size={24} />
                          <span className="text-[12px] text-gray-600">{assignee.name.split(" ")[0]}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: priorityColors[task.priority] }}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: priorityColors[task.priority] }} />
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusMap[task.status] || "gray"}>{task.status.replace("-", " ")}</Badge>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-gray-500">
                      {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </td>
                    <td className="px-4 py-3 text-[12px] text-gray-500">
                      {task.loggedHours}h/{task.estimatedHours}h
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
