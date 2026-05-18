"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Bell, Plus, ChevronDown, Command, X,
  FolderKanban, CheckSquare, Users, Sparkles,
} from "lucide-react";
import { CURRENT_USER, NOTIFICATIONS } from "@/lib/data";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = NOTIFICATIONS.filter(n => !n.read).length;

  const searchResults = searchQuery.length > 1 ? [
    { icon: FolderKanban, label: "Nexus Platform 3.0", sub: "Project", href: "/projects" },
    { icon: CheckSquare, label: "Implement GraphQL Federation", sub: "Task", href: "/tasks" },
    { icon: Users, label: "Alexandra Chen", sub: "Employee", href: "/employees" },
    { icon: Sparkles, label: "AI Assistant", sub: "Page", href: "/ai-assistant" },
  ].filter(r => r.label.toLowerCase().includes(searchQuery.toLowerCase())) : [];

  return (
    <header className="h-14 bg-white border-b border-surface-200 flex items-center px-5 gap-4 sticky top-0 z-40">
      {/* Page title */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <h1 className="text-[15px] font-semibold text-gray-900 leading-none">{title}</h1>
          {subtitle && (
            <span className="text-[12px] text-gray-400">{subtitle}</span>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <button
          onClick={() => setSearchOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 bg-surface-50 border border-surface-200 rounded-lg text-[13px] text-gray-400 hover:border-gray-300 transition-colors w-52 group"
        >
          <Search size={13} />
          <span className="flex-1 text-left">Search anything…</span>
          <span className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
            <Command size={10} />
            <span className="text-[10px]">K</span>
          </span>
        </button>

        <AnimatePresence>
          {searchOpen && (
            <>
              <div className="fixed inset-0 z-50" onClick={() => { setSearchOpen(false); setSearchQuery(""); }} />
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-surface-200 overflow-hidden z-50"
              >
                <div className="flex items-center gap-2 p-3 border-b border-surface-100">
                  <Search size={14} className="text-gray-400" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search projects, tasks, people…"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="flex-1 text-[13px] outline-none text-gray-700 placeholder:text-gray-400"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")}>
                      <X size={13} className="text-gray-400" />
                    </button>
                  )}
                </div>
                {searchResults.length > 0 ? (
                  <div className="py-1">
                    {searchResults.map((result, i) => (
                      <Link
                        key={i}
                        href={result.href}
                        onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                      >
                        <div className="flex items-center gap-3 px-3 py-2.5 hover:bg-surface-50 transition-colors">
                          <result.icon size={14} className="text-brand-500 flex-shrink-0" />
                          <div>
                            <p className="text-[13px] font-medium text-gray-800">{result.label}</p>
                            <p className="text-[11px] text-gray-400">{result.sub}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : searchQuery.length > 1 ? (
                  <div className="p-6 text-center text-[13px] text-gray-400">No results found</div>
                ) : (
                  <div className="p-3">
                    <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium mb-2">Quick Links</p>
                    {[
                      { href: "/dashboard", label: "Dashboard" },
                      { href: "/projects", label: "All Projects" },
                      { href: "/tasks", label: "My Tasks" },
                      { href: "/analytics", label: "Analytics" },
                    ].map(l => (
                      <Link key={l.href} href={l.href} onClick={() => setSearchOpen(false)}>
                        <div className="px-2 py-2 text-[13px] text-gray-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors cursor-pointer">
                          {l.label}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* New button */}
        <button className="btn btn-primary text-[12px] py-1.5 px-3">
          <Plus size={14} />
          <span>New</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"
          >
            <Bell size={16} className="text-gray-500" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white font-bold flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-surface-200 overflow-hidden z-50"
                >
                  <div className="px-4 py-3 border-b border-surface-100 flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-gray-800">Notifications</p>
                    <span className="text-[11px] text-brand-600 font-medium cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {NOTIFICATIONS.slice(0, 5).map(n => (
                      <div key={n.id} className={`px-4 py-3 border-b border-surface-50 hover:bg-surface-50 transition-colors cursor-pointer ${!n.read ? "bg-brand-50/30" : ""}`}>
                        <div className="flex items-start gap-2">
                          {!n.read && <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mt-1.5 flex-shrink-0" />}
                          <div className={!n.read ? "" : "pl-3.5"}>
                            <p className="text-[12px] font-semibold text-gray-800 leading-snug">{n.title}</p>
                            <p className="text-[11px] text-gray-500 mt-0.5 leading-snug line-clamp-2">{n.message}</p>
                            <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center">
                    <Link href="/notifications" onClick={() => setNotifOpen(false)}>
                      <span className="text-[12px] text-brand-600 font-medium hover:underline cursor-pointer">View all notifications</span>
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-2 pl-1 cursor-pointer group">
          <Image
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.name}
            width={28}
            height={28}
            className="rounded-full border border-surface-200"
          />
          <ChevronDown size={13} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
        </div>
      </div>
    </header>
  );
}
