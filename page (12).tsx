"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Send, RotateCcw, TrendingUp, AlertTriangle,
  Users, Zap, ChevronRight, Bot, User, Copy, ThumbsUp, ThumbsDown,
} from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { AI_INSIGHTS, CURRENT_USER } from "@/lib/data";

const QUICK_PROMPTS = [
  "What are the biggest risks in our current projects?",
  "Which team members are overloaded?",
  "Summarize this week's performance metrics",
  "Predict Q3 revenue completion probability",
  "Which project is most likely to miss its deadline?",
  "Suggest task reassignments to optimize team load",
];

const DEMO_RESPONSES: Record<string, string> = {
  default: "I've analyzed your project data and team metrics. Based on current velocity, Nexus Platform 3.0 is tracking well at 67% completion with a healthy sprint burndown. However, I've flagged a potential bottleneck: Priya Sharma is currently at 142% capacity across 3 concurrent projects, which could impact the GraphQL Federation milestone due July 25.\n\nRecommendations:\n• Reassign 2 backend tasks from Priya to David Park (currently at 68% capacity)\n• The Atlas Analytics deadline of October 15 looks achievable at current pace\n• Consider scheduling a pre-mortem for the Quantum Security Audit — it's only 31% complete with 45 days remaining\n\nOverall team health score: 82/100 — Good, with actionable improvements available.",
  risk: "🔴 **3 Active Risk Alerts Detected:**\n\n1. **Quantum Security Audit** — Critical delay risk. Only 31% complete but 45% of timeline consumed. Recommend immediate scope review or resource injection.\n\n2. **Helios Mobile App** — In review since Jul 12. Review cycle taking 6+ days vs 2-day target. Stakeholder availability may be the bottleneck.\n\n3. **Priya Sharma** — At 142% capacity. High burnout risk for a key contributor on 3 critical path items.\n\n**Probability of all projects hitting Q3 targets: 71%** (down from 79% last week)",
  overloaded: "**Workload Analysis — Current Sprint:**\n\n🔴 Overloaded (>100% capacity):\n• Priya Sharma — 142% (3 projects, 31 active tasks)\n• Raj Patel — 118% (4 projects, 26 tasks)\n\n🟡 Near Capacity (80–100%):\n• Alexandra Chen — 95%\n• Emma Thompson — 88%\n\n🟢 Available Capacity:\n• David Park — 68% (can absorb 2–3 more tasks)\n• James O'Brien — 52% (significant availability)\n\n**Recommended rebalancing:** Move 4 tasks from Priya/Raj to David/James. Projected impact: reduce overload risk by 60%, improve sprint delivery probability from 74% → 91%.",
};

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello, Alexandra! 👋 I'm your AI project intelligence assistant. I have full context on your 6 active projects, 8 team members, and real-time metrics.\n\nWhat would you like to know?",
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(content?: string) {
    const text = (content || input).trim();
    if (!text) return;
    setInput("");

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    await new Promise(r => setTimeout(r, 1400));

    let response = DEMO_RESPONSES.default;
    if (text.toLowerCase().includes("risk")) response = DEMO_RESPONSES.risk;
    else if (text.toLowerCase().includes("overload") || text.toLowerCase().includes("capacity") || text.toLowerCase().includes("overloaded")) response = DEMO_RESPONSES.overloaded;

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  }

  return (
    <AppLayout title="AI Assistant" subtitle="Powered by project intelligence">
      <div className="grid grid-cols-12 gap-5 h-[calc(100vh-9rem)]">
        {/* Left: Insights panel */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          {/* AI Insights */}
          <motion.div className="card p-5" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                <Zap size={13} className="text-white" />
              </div>
              <h3 className="text-[13px] font-semibold text-gray-900">Proactive Insights</h3>
            </div>
            <div className="space-y-3">
              {AI_INSIGHTS.map((insight, i) => (
                <motion.div
                  key={insight.id}
                  className="p-3 rounded-xl cursor-pointer hover:shadow-sm transition-all border"
                  style={{ borderColor: `${insight.color}30`, background: `${insight.color}06` }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  onClick={() => sendMessage(insight.title)}
                  whileHover={{ x: 2 }}
                >
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-[12px] font-semibold text-gray-900 flex-1">{insight.title}</p>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ background: `${insight.color}20`, color: insight.color }}>
                      {insight.confidence}%
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">{insight.description}</p>
                  <div className="flex items-center gap-1 mt-1.5 text-[10px] font-semibold" style={{ color: insight.color }}>
                    <span>{insight.action}</span>
                    <ChevronRight size={9} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick prompts */}
          <motion.div className="card p-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <p className="text-[12px] font-semibold text-gray-700 mb-3">Quick Questions</p>
            <div className="space-y-1.5">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(prompt)}
                  className="w-full text-left text-[11.5px] text-gray-600 px-3 py-2 rounded-lg hover:bg-brand-50 hover:text-brand-700 transition-colors border border-transparent hover:border-brand-100"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Chat interface */}
        <motion.div
          className="col-span-12 lg:col-span-8 card flex flex-col overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-surface-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                <Sparkles size={15} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-gray-900">Nexus AI</p>
                <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
                  Active · Full project context loaded
                </p>
              </div>
            </div>
            <button
              onClick={() => setMessages([{ id: "welcome", role: "assistant", content: "Session reset. How can I help you?", timestamp: "Just now" }])}
              className="btn btn-secondary text-[11px] py-1.5 px-2.5"
            >
              <RotateCcw size={11} />
              Reset
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === "assistant"
                      ? "bg-gradient-to-br from-brand-500 to-purple-600"
                      : "bg-gray-800"
                  }`}>
                    {msg.role === "assistant"
                      ? <Sparkles size={14} className="text-white" />
                      : <User size={14} className="text-white" />
                    }
                  </div>
                  <div className={`flex-1 max-w-2xl ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                    <div className={`px-4 py-3 rounded-2xl text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-brand-600 text-white rounded-tr-sm"
                        : "bg-surface-50 text-gray-800 rounded-tl-sm border border-surface-200"
                    }`}>
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                    </div>
                    {msg.role === "assistant" && (
                      <div className="flex items-center gap-2 mt-1.5 opacity-0 group-hover:opacity-100">
                        <button className="text-[10px] text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors">
                          <Copy size={10} /> Copy
                        </button>
                        <button className="text-[10px] text-gray-400 hover:text-emerald-500 transition-colors"><ThumbsUp size={10} /></button>
                        <button className="text-[10px] text-gray-400 hover:text-red-500 transition-colors"><ThumbsDown size={10} /></button>
                      </div>
                    )}
                    <span className="text-[10px] text-gray-400 mt-1">{msg.timestamp}</span>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div className="px-4 py-3 bg-surface-50 rounded-2xl rounded-tl-sm border border-surface-200">
                    <div className="flex items-center gap-1.5">
                      {[0, 1, 2].map(i => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-brand-400 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-5 py-4 border-t border-surface-100">
            <div className="flex items-center gap-3 bg-surface-50 border border-surface-200 rounded-xl px-4 py-2.5 focus-within:border-brand-300 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
                placeholder="Ask about your projects, team, risks, forecasts…"
                className="flex-1 bg-transparent text-[13px] text-gray-800 placeholder:text-gray-400 outline-none"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="w-8 h-8 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
              >
                <Send size={14} className="text-white" />
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 text-center">AI responses are based on your project data. Always verify critical decisions.</p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
