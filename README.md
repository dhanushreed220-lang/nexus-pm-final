"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Zap, ArrowRight, Shield, Users, BarChart3, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const FEATURES = [
  { icon: BarChart3, text: "Real-time analytics & KPI tracking" },
  { icon: Users, text: "Cross-team collaboration tools" },
  { icon: Shield, text: "Enterprise-grade security & compliance" },
  { icon: CheckCircle2, text: "AI-powered project insights" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("a.chen@nexuspm.io");
  const [password, setPassword] = useState("password");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    if (email && password) {
      router.push("/dashboard");
    } else {
      setError("Please enter valid credentials");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: "#fafafa" }}>
      {/* Left panel — brand */}
      <motion.div
        className="hidden lg:flex flex-col justify-between w-1/2 relative overflow-hidden"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          background: "linear-gradient(145deg, #0f0f23 0%, #1a1a3e 40%, #0f172a 100%)",
        }}
      >
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full" style={{ background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)" }} />
          <div className="absolute top-1/2 -right-20 w-60 h-60 rounded-full" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)" }} />
          <div className="absolute -bottom-20 left-1/4 w-48 h-48 rounded-full" style={{ background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)" }} />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />
        </div>

        {/* Logo */}
        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-xl tracking-tight">Nexus PM</p>
              <p className="text-white/40 text-[11px] uppercase tracking-widest">Enterprise</p>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 px-10 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Manage projects<br />
              <span className="gradient-text">at enterprise scale</span>
            </h2>
            <p className="text-white/50 text-[15px] leading-relaxed mb-8">
              Trusted by 2,400+ teams worldwide to deliver projects on time, within budget, and with complete visibility.
            </p>

            {/* Features */}
            <div className="space-y-3 mb-10">
              {FEATURES.map((feat, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                >
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <feat.icon size={14} className="text-brand-400" />
                  </div>
                  <span className="text-white/70 text-[13px]">{feat.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-white/10">
              {[
                { label: "Teams", value: "2,400+" },
                { label: "Projects", value: "85K+" },
                { label: "Uptime", value: "99.9%" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-[11px] text-white/40 uppercase tracking-wider mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating dashboard preview */}
        <motion.div
          className="absolute right-0 top-1/3 -translate-y-1/2 w-64 bg-white/8 backdrop-blur-sm border border-white/10 rounded-xl p-4 mr-[-60px]"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] text-white/70 font-medium">Live Dashboard</span>
          </div>
          {[
            { label: "Active Projects", value: "6", color: "#818cf8" },
            { label: "Team Utilization", value: "87%", color: "#34d399" },
            { label: "Tasks Done Today", value: "24", color: "#fb923c" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
              <span className="text-[11px] text-white/50">{item.label}</span>
              <span className="text-[12px] font-bold" style={{ color: item.color }}>{item.value}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right panel — login form */}
      <motion.div
        className="flex-1 flex items-center justify-center p-8"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <p className="text-gray-900 font-bold text-xl">Nexus PM</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
            <p className="text-gray-500 text-[14px] mb-8">Sign in to your workspace</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input"
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[13px] font-medium text-gray-700">Password</label>
                  <button type="button" className="text-[12px] text-brand-600 hover:underline">Forgot password?</button>
                </div>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="input pr-10"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[12px] text-red-500 bg-red-50 px-3 py-2 rounded-lg"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={loading}
                className="w-full btn btn-primary py-2.5 justify-center text-[14px] font-semibold mt-2"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Signing in…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign in
                    <ArrowRight size={15} />
                  </span>
                )}
              </motion.button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-surface-200" />
              <span className="text-[12px] text-gray-400">or continue with</span>
              <div className="flex-1 h-px bg-surface-200" />
            </div>

            {/* SSO options */}
            <div className="grid grid-cols-2 gap-3">
              {["Google", "Microsoft"].map(provider => (
                <button
                  key={provider}
                  className="btn btn-secondary py-2 text-[13px] justify-center"
                  onClick={() => router.push("/dashboard")}
                >
                  {provider}
                </button>
              ))}
            </div>

            <p className="text-center text-[12px] text-gray-400 mt-6">
              Demo credentials pre-filled. Just click{" "}
              <span className="font-semibold text-brand-600">Sign in</span> to explore.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
