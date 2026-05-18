"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, FolderKanban, CheckSquare, Users, Building2,
  BarChart3, FileText, Bell, Calendar, Clock, MessageSquare,
  Sparkles, FileArchive, Settings, ChevronLeft, ChevronRight,
  Zap, TrendingUp, LogOut, HelpCircle,
} from "lucide-react";
import { COMPANY, CURRENT_USER } from "@/lib/data";
import { getInitials } from "@/lib/utils";
import Image from "next/image";

const NAV_SECTIONS = [
  {
    label: "Workspace",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/projects", label: "Projects", icon: FolderKanban },
      { href: "/tasks", label: "Tasks", icon: CheckSquare },
      { href: "/calendar", label: "Calendar", icon: Calendar },
    ],
  },
  {
    label: "People",
    items: [
      { href: "/employees", label: "Employees", icon: Users },
      { href: "/clients", label: "Clients", icon: Building2 },
      { href: "/chat", label: "Team Chat", icon: MessageSquare, badge: 3 },
      { href: "/attendance", label: "Attendance", icon: Clock },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/reports", label: "Reports", icon: TrendingUp },
      { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles, badge: "NEW" },
    ],
  },
  {
    label: "Resources",
    items: [
      { href: "/documents", label: "Documents", icon: FileArchive },
      { href: "/notifications", label: "Notifications", icon: Bell, badge: 5 },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      className="sidebar h-screen flex flex-col fixed left-0 top-0 z-50 shadow-xl"
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/8">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <p className="text-white font-bold text-[15px] leading-none tracking-tight">{COMPANY.name}</p>
              <p className="text-[10px] text-white/40 mt-0.5 leading-none uppercase tracking-widest">Enterprise</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-1">
            <AnimatePresence>
              {!collapsed && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] font-semibold uppercase tracking-widest text-white/25 px-3 py-2 mt-1"
                >
                  {section.label}
                </motion.p>
              )}
            </AnimatePresence>
            {section.items.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    className={`nav-item relative group ${isActive ? "active" : ""}`}
                    whileHover={{ x: collapsed ? 0 : 2 }}
                    transition={{ duration: 0.1 }}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon
                      className={`w-4.5 h-4.5 flex-shrink-0 transition-colors ${
                        isActive ? "text-brand-400" : "text-white/40 group-hover:text-white/70"
                      }`}
                      size={17}
                    />
                    <AnimatePresence>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex-1 text-[13px]"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {!collapsed && item.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        typeof item.badge === "number"
                          ? "bg-red-500 text-white"
                          : "bg-brand-500/30 text-brand-300"
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-brand-500/20 rounded-lg"
                        style={{ zIndex: -1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/8 p-2 space-y-1">
        <Link href="/settings">
          <div className={`nav-item ${pathname === "/settings" ? "active" : ""}`}>
            <Settings size={17} className="text-white/40 flex-shrink-0" />
            {!collapsed && <span className="text-[13px]">Settings</span>}
          </div>
        </Link>
        <div className="nav-item cursor-pointer">
          <HelpCircle size={17} className="text-white/40 flex-shrink-0" />
          {!collapsed && <span className="text-[13px]">Help & Support</span>}
        </div>

        {/* User profile */}
        <div className={`flex items-center gap-2.5 p-2 rounded-lg mt-2 cursor-pointer hover:bg-white/5 transition-colors ${collapsed ? "justify-center" : ""}`}>
          <Image
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.name}
            width={30}
            height={30}
            className="rounded-full flex-shrink-0 border border-white/20"
          />
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-[12px] font-semibold text-white/90 truncate">{CURRENT_USER.name.split(" ")[0]} {CURRENT_USER.name.split(" ")[1][0]}.</p>
                <p className="text-[10px] text-white/35 truncate">{CURRENT_USER.role}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!collapsed && (
            <Link href="/login">
              <LogOut size={14} className="text-white/30 hover:text-red-400 transition-colors flex-shrink-0" />
            </Link>
          )}
        </div>
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-7 w-6 h-6 bg-white border border-surface-200 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow z-10"
      >
        {collapsed
          ? <ChevronRight size={12} className="text-gray-500" />
          : <ChevronLeft size={12} className="text-gray-500" />
        }
      </button>
    </motion.aside>
  );
}
