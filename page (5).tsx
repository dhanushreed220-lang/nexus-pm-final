"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Download, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { ATTENDANCE, EMPLOYEES } from "@/lib/data";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const statusVariant: Record<string, "success" | "warning" | "danger" | "gray"> = {
  present: "success",
  late: "warning",
  absent: "danger",
  holiday: "info" as any,
  remote: "purple" as any,
};

// Generate a month grid for demo
function generateMonthData() {
  const rows = [];
  for (const emp of EMPLOYEES) {
    const days: Record<number, string> = {};
    for (let d = 1; d <= 31; d++) {
      const roll = Math.random();
      if (d % 7 === 0 || d % 7 === 6) days[d] = "off";
      else if (roll < 0.05) days[d] = "absent";
      else if (roll < 0.12) days[d] = "late";
      else if (roll < 0.18) days[d] = "remote";
      else days[d] = "present";
    }
    rows.push({ employee: emp, days });
  }
  return rows;
}

const monthData = generateMonthData();

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState<"today" | "month">("today");

  const presentCount = ATTENDANCE.filter(a => a.status === "present").length;
  const lateCount = ATTENDANCE.filter(a => a.status === "late").length;
  const absentCount = ATTENDANCE.filter(a => a.status === "absent").length;
  const avgHours = (ATTENDANCE.filter(a => a.hours > 0).reduce((a, r) => a + r.hours, 0) / ATTENDANCE.filter(a => a.hours > 0).length).toFixed(1);

  return (
    <AppLayout title="Attendance" subtitle="Team time tracking">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Present Today", value: presentCount, color: "#10b981", icon: "✅" },
          { label: "Late Arrivals", value: lateCount, color: "#f59e0b", icon: "⏰" },
          { label: "Absent", value: absentCount, color: "#ef4444", icon: "❌" },
          { label: "Avg Hours", value: `${avgHours}h`, color: "#6366f1", icon: "⏱️" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="card p-4 flex items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: `${stat.color}15` }}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[22px] font-bold text-gray-900">{stat.value}</p>
              <p className="text-[11px] text-gray-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tab switcher */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-1 bg-white border border-surface-200 rounded-lg p-1">
          {(["today", "month"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-[12px] font-medium capitalize transition-all ${
                activeTab === tab ? "bg-brand-600 text-white" : "text-gray-600 hover:bg-surface-100"
              }`}
            >
              {tab === "today" ? "Today's Log" : "Monthly View"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {activeTab === "month" && (
            <div className="flex items-center gap-1 bg-white border border-surface-200 rounded-lg px-3 py-1.5">
              <button><ChevronLeft size={14} className="text-gray-400" /></button>
              <span className="text-[13px] font-medium text-gray-700 px-2">July 2024</span>
              <button><ChevronRight size={14} className="text-gray-400" /></button>
            </div>
          )}
          <button className="btn btn-secondary text-[12px] py-1.5">
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {activeTab === "today" ? (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-100">
                {["Employee", "Department", "Check In", "Check Out", "Hours", "Status"].map(h => (
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ATTENDANCE.map((record, i) => {
                const employee = EMPLOYEES.find(e => e.name === record.employee);
                return (
                  <motion.tr
                    key={i}
                    className="table-row"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {employee && <Avatar src={employee.avatar} name={employee.name} size={32} />}
                        <span className="text-[13px] font-semibold text-gray-900">{record.employee}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[12px] text-gray-500">{employee?.department}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5 text-[12px] text-gray-700">
                        <Clock size={11} className="text-gray-400" />
                        {record.checkIn}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5 text-[12px] text-gray-700">
                        <Clock size={11} className="text-gray-400" />
                        {record.checkOut}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {record.hours > 0 ? (
                        <span className={`text-[13px] font-bold ${record.hours > 9 ? "text-brand-600" : "text-gray-700"}`}>
                          {record.hours.toFixed(1)}h
                        </span>
                      ) : (
                        <span className="text-[12px] text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={statusVariant[record.status] || "gray"} dot>{record.status}</Badge>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* Monthly heat map */
        <div className="card overflow-x-auto">
          <div className="p-5">
            <div className="flex items-center gap-4 mb-4 text-[11px] text-gray-500">
              {[
                { label: "Present", color: "#10b981" },
                { label: "Remote", color: "#6366f1" },
                { label: "Late", color: "#f59e0b" },
                { label: "Absent", color: "#ef4444" },
                { label: "Day Off", color: "#e4e4e7" },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm" style={{ background: l.color }} />
                  {l.label}
                </div>
              ))}
            </div>
          </div>
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-surface-100">
                <th className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-5 py-2 w-44">Employee</th>
                {Array.from({ length: 22 }, (_, i) => i + 1).map(d => (
                  <th key={d} className="text-center text-[10px] text-gray-400 py-2 w-7">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthData.map((row, ri) => (
                <motion.tr
                  key={row.employee.id}
                  className="border-b border-surface-50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: ri * 0.04 }}
                >
                  <td className="px-5 py-2">
                    <div className="flex items-center gap-2">
                      <Avatar src={row.employee.avatar} name={row.employee.name} size={24} />
                      <span className="text-[12px] font-medium text-gray-800 truncate">{row.employee.name.split(" ")[0]}</span>
                    </div>
                  </td>
                  {Array.from({ length: 22 }, (_, i) => i + 1).map(d => {
                    const status = row.days[d];
                    const colors: Record<string, string> = {
                      present: "#10b981",
                      remote: "#6366f1",
                      late: "#f59e0b",
                      absent: "#ef4444",
                      off: "#e4e4e7",
                    };
                    return (
                      <td key={d} className="py-2 text-center">
                        <div
                          className="w-5 h-5 rounded-sm mx-auto cursor-pointer hover:opacity-80 transition-opacity"
                          style={{ background: colors[status] || "#e4e4e7" }}
                          title={`${row.employee.name} — Day ${d}: ${status}`}
                        />
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
