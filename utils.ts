"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hash, Lock, Plus, Search, Send, Paperclip, Smile, MoreHorizontal,
  Phone, Video, Users, ChevronDown, Pin, Bookmark,
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import Avatar from "@/components/ui/Avatar";
import { MESSAGES, EMPLOYEES, CURRENT_USER } from "@/lib/data";

const CHANNELS = [
  { id: "general", name: "general", icon: Hash, unread: 3, pinned: false },
  { id: "engineering", name: "engineering", icon: Hash, unread: 0, pinned: false },
  { id: "design", name: "design", icon: Hash, unread: 1, pinned: false },
  { id: "marketing", name: "marketing", icon: Hash, unread: 0, pinned: false },
  { id: "leadership", name: "leadership", icon: Lock, unread: 2, pinned: false },
];

const DMS = [
  { id: "dm1", name: "Marcus Williams", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face", status: "active", unread: 1 },
  { id: "dm2", name: "Priya Sharma", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face", status: "active", unread: 0 },
  { id: "dm3", name: "Raj Patel", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face", status: "away", unread: 0 },
];

export default function ChatPage() {
  const [activeChannel, setActiveChannel] = useState("general");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(MESSAGES);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage() {
    if (!message.trim()) return;
    setMessages(prev => [...prev, {
      id: `m${Date.now()}`,
      channel: "general",
      user: CURRENT_USER.name,
      avatar: CURRENT_USER.avatar,
      message: message.trim(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      reactions: [],
    }]);
    setMessage("");
  }

  return (
    <AppLayout title="Team Chat" subtitle="Real-time collaboration">
      <div className="flex h-[calc(100vh-8rem)] -mt-6 -mx-6 bg-white rounded-none overflow-hidden border-t border-surface-200">
        {/* Sidebar */}
        <div className="w-56 bg-surface-50 border-r border-surface-200 flex flex-col flex-shrink-0">
          {/* Workspace header */}
          <div className="p-4 border-b border-surface-200">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-gray-900">Nexus PM</span>
              <ChevronDown size={13} className="text-gray-500" />
            </div>
            <div className="relative mt-2">
              <Search size={11} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input placeholder="Search…" className="w-full pl-6 pr-2 py-1 text-[11px] bg-white border border-surface-200 rounded-md outline-none" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {/* Channels */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1 px-1">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Channels</span>
                <button><Plus size={12} className="text-gray-400" /></button>
              </div>
              {CHANNELS.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannel(ch.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[12px] transition-colors ${
                    activeChannel === ch.id ? "bg-brand-100 text-brand-700 font-semibold" : "text-gray-600 hover:bg-surface-100"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <ch.icon size={12} />
                    {ch.name}
                  </span>
                  {ch.unread > 0 && (
                    <span className="bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {ch.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* DMs */}
            <div>
              <div className="flex items-center justify-between mb-1 px-1">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Direct Messages</span>
                <button><Plus size={12} className="text-gray-400" /></button>
              </div>
              {DMS.map(dm => (
                <button
                  key={dm.id}
                  className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-surface-100 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Avatar src={dm.avatar} name={dm.name} size={22} showStatus status={dm.status as any} />
                    <span className={`text-[12px] ${dm.unread > 0 ? "font-semibold text-gray-900" : "text-gray-600"}`}>
                      {dm.name.split(" ")[0]}
                    </span>
                  </div>
                  {dm.unread > 0 && (
                    <span className="bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {dm.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main chat */}
        <div className="flex-1 flex flex-col">
          {/* Channel header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-surface-200 bg-white">
            <div className="flex items-center gap-2">
              <Hash size={16} className="text-gray-500" />
              <span className="text-[14px] font-bold text-gray-900">{activeChannel}</span>
              <span className="text-[12px] text-gray-400 border-l border-surface-200 pl-3 ml-1">All team announcements and work-based matters</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"><Phone size={15} className="text-gray-500" /></button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"><Video size={15} className="text-gray-500" /></button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"><Users size={15} className="text-gray-500" /></button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"><MoreHorizontal size={15} className="text-gray-500" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg, i) => {
              const isMe = msg.user === CURRENT_USER.name;
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`flex items-start gap-3 group ${isMe ? "flex-row-reverse" : ""}`}
                >
                  <Avatar src={msg.avatar} name={msg.user} size={34} />
                  <div className={`flex-1 max-w-xl ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                    <div className={`flex items-baseline gap-2 mb-1 ${isMe ? "flex-row-reverse" : ""}`}>
                      <span className="text-[13px] font-semibold text-gray-900">{msg.user}</span>
                      <span className="text-[11px] text-gray-400">{msg.time}</span>
                    </div>
                    <div className={`px-4 py-2.5 rounded-2xl text-[13px] leading-relaxed max-w-full ${
                      isMe
                        ? "bg-brand-600 text-white rounded-tr-sm"
                        : "bg-surface-100 text-gray-800 rounded-tl-sm"
                    }`}>
                      {msg.message}
                    </div>
                    {msg.reactions.length > 0 && (
                      <div className="flex items-center gap-1 mt-1">
                        {msg.reactions.map((r, ri) => (
                          <button key={ri} className="flex items-center gap-1 text-[11px] bg-white border border-surface-200 rounded-full px-2 py-0.5 hover:bg-surface-50 transition-colors">
                            {r.emoji} <span className="font-semibold text-gray-600">{r.count}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Message input */}
          <div className="px-5 py-4 border-t border-surface-200">
            <div className="flex items-center gap-3 bg-surface-50 border border-surface-200 rounded-xl px-4 py-2.5 focus-within:border-brand-300 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <button className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0">
                <Paperclip size={16} />
              </button>
              <input
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
                placeholder={`Message #${activeChannel}`}
                className="flex-1 bg-transparent text-[13px] text-gray-800 placeholder:text-gray-400 outline-none"
              />
              <button className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0">
                <Smile size={16} />
              </button>
              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center flex-shrink-0 hover:bg-brand-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={13} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Members panel */}
        <div className="w-52 border-l border-surface-200 flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-surface-200">
            <span className="text-[12px] font-semibold text-gray-700">Members — {EMPLOYEES.length}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">Online — {EMPLOYEES.filter(e => e.status === "active").length}</p>
            {EMPLOYEES.filter(e => e.status === "active").map(emp => (
              <div key={emp.id} className="flex items-center gap-2 px-1 py-1.5 rounded-lg hover:bg-surface-50 cursor-pointer">
                <Avatar src={emp.avatar} name={emp.name} size={24} showStatus status="active" />
                <span className="text-[12px] text-gray-700 truncate">{emp.name.split(" ")[0]}</span>
              </div>
            ))}
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-1 mt-3 mb-2">Offline — {EMPLOYEES.filter(e => e.status !== "active").length}</p>
            {EMPLOYEES.filter(e => e.status !== "active").map(emp => (
              <div key={emp.id} className="flex items-center gap-2 px-1 py-1.5 rounded-lg hover:bg-surface-50 cursor-pointer opacity-60">
                <Avatar src={emp.avatar} name={emp.name} size={24} showStatus status={emp.status as any} />
                <span className="text-[12px] text-gray-500 truncate">{emp.name.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
