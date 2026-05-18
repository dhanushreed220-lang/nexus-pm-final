"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus, Search, Mail, Phone, MapPin, MoreHorizontal,
  Star, TrendingUp, FolderKanban, CheckSquare, Filter,
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import { EMPLOYEES } from "@/lib/data";

const DEPT_FILTERS = ["All", "Engineering", "Design", "Marketing", "Analytics", "Infrastructure", "Customer Success"];

const statusVariant: Record<string, "success" | "warning" | "gray"> = {
  active: "success",
  away: "warning",
  offline: "gray",
};

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = EMPLOYEES.filter(e => {
    const matchDept = dept === "All" || e.department === dept;
    const matchSearch = !search ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.role.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  return (
    <AppLayout title="Employees" subtitle={`${EMPLOYEES.length} team members`}>
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Employees", value: EMPLOYEES.length, color: "#6366f1" },
          { label: "Active Now", value: EMPLOYEES.filter(e => e.status === "active").length, color: "#10b981" },
          { label: "Avg Performance", value: `${Math.round(EMPLOYEES.reduce((a, e) => a + e.performance, 0) / EMPLOYEES.length)}%`, color: "#8b5cf6" },
          { label: "Departments", value: new Set(EMPLOYEES.map(e => e.department)).size, color: "#06b6d4" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="card p-4 flex items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold" style={{ background: `${stat.color}15`, color: stat.color }}>
              {stat.value}
            </div>
            <p className="text-[13px] text-gray-600 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="relative max-w-60">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search employees…"
            className="input pl-8 text-[13px] py-2"
          />
        </div>
        <div className="flex items-center gap-1.5 bg-white border border-surface-200 rounded-lg p-1 flex-wrap">
          {DEPT_FILTERS.map(d => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all whitespace-nowrap ${
                dept === d ? "bg-brand-600 text-white" : "text-gray-600 hover:bg-surface-100"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center bg-white border border-surface-200 rounded-lg p-1 gap-1">
            {["grid","list"].map(v => (
              <button
                key={v}
                onClick={() => setView(v as any)}
                className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all capitalize ${view === v ? "bg-brand-600 text-white" : "text-gray-600"}`}
              >
                {v}
              </button>
            ))}
          </div>
          <button className="btn btn-primary text-[12px] py-1.5">
            <Plus size={13} />
            Add Employee
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {filtered.map((emp, i) => (
            <motion.div
              key={emp.id}
              className="card p-5 cursor-pointer group"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar src={emp.avatar} name={emp.name} size={44} showStatus status={emp.status as any} />
                  <div>
                    <p className="text-[14px] font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">{emp.name}</p>
                    <p className="text-[12px] text-gray-500 mt-0.5">{emp.role}</p>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 flex items-center justify-center rounded-lg hover:bg-surface-100">
                  <MoreHorizontal size={14} className="text-gray-400" />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-[11px] px-2 py-1 rounded-full font-medium bg-surface-100 text-gray-600">{emp.department}</span>
                <Badge variant={statusVariant[emp.status]}>{emp.status}</Badge>
              </div>

              <div className="space-y-2 mb-4 text-[12px] text-gray-500">
                <div className="flex items-center gap-2">
                  <Mail size={11} className="text-gray-400" />
                  <span className="truncate">{emp.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={11} className="text-gray-400" />
                  <span>{emp.location}</span>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] text-gray-500">Performance</span>
                  <span className="text-[12px] font-bold text-gray-800">{emp.performance}%</span>
                </div>
                <ProgressBar value={emp.performance} showLabel={false} size="sm" />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-surface-100">
                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                  <FolderKanban size={11} />
                  <span>{emp.projects} projects</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                  <CheckSquare size={11} />
                  <span>{emp.tasks} tasks</span>
                </div>
                <span className="text-[11px] text-gray-400">Since {new Date(emp.joined).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-100">
                {["Employee", "Department", "Status", "Projects", "Tasks", "Performance", "Location", "Salary"].map(h => (
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp, i) => (
                <motion.tr
                  key={emp.id}
                  className="table-row cursor-pointer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar src={emp.avatar} name={emp.name} size={34} showStatus status={emp.status as any} />
                      <div>
                        <p className="text-[13px] font-semibold text-gray-900">{emp.name}</p>
                        <p className="text-[11px] text-gray-400">{emp.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-gray-600">{emp.department}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[emp.status]} dot>{emp.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-gray-700">{emp.projects}</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-gray-700">{emp.tasks}</td>
                  <td className="px-4 py-3 w-36">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={emp.performance} showLabel={false} size="sm" />
                      <span className="text-[11px] font-bold text-gray-700 flex-shrink-0">{emp.performance}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-gray-500">{emp.location}</td>
                  <td className="px-4 py-3 text-[12px] font-semibold text-gray-700">{emp.salary}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
