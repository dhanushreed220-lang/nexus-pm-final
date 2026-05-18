@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-inter: 'Inter', sans-serif;
  --font-jetbrains: 'JetBrains Mono', monospace;

  /* Brand */
  --brand-primary: #6366f1;
  --brand-secondary: #8b5cf6;
  --brand-accent: #06b6d4;
  --brand-success: #10b981;
  --brand-warning: #f59e0b;
  --brand-danger: #ef4444;

  /* Surfaces */
  --surface-bg: #ffffff;
  --surface-subtle: #fafafa;
  --surface-muted: #f4f4f5;
  --surface-border: #e4e4e7;

  /* Text */
  --text-primary: #09090b;
  --text-secondary: #52525b;
  --text-muted: #a1a1aa;

  /* Sidebar */
  --sidebar-bg: #0f0f23;
  --sidebar-text: #a8a8c3;
  --sidebar-active: #6366f1;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-inter);
  background-color: var(--surface-subtle);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #d4d4d8;
  border-radius: 99px;
}
::-webkit-scrollbar-thumb:hover {
  background: #a1a1aa;
}

/* Glass card */
.glass {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.glass-dark {
  background: rgba(15, 15, 35, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

/* Sidebar */
.sidebar {
  background: var(--sidebar-bg);
  background-image: 
    radial-gradient(at 20% 20%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
    radial-gradient(at 80% 80%, rgba(139, 92, 246, 0.1) 0px, transparent 50%);
}

/* Card */
.card {
  background: white;
  border: 1px solid var(--surface-border);
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04);
  transition: all 0.2s ease;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0,0,0,0.04), 0 16px 32px rgba(99,102,241,0.1);
  transform: translateY(-1px);
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Progress bar */
.progress-bar {
  height: 6px;
  background: var(--surface-muted);
  border-radius: 99px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  transition: width 0.5s ease;
}

/* Status badge */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.badge-success {
  background: #d1fae5;
  color: #065f46;
}

.badge-warning {
  background: #fef3c7;
  color: #92400e;
}

.badge-danger {
  background: #fee2e2;
  color: #991b1b;
}

.badge-info {
  background: #dbeafe;
  color: #1e40af;
}

.badge-purple {
  background: #ede9fe;
  color: #5b21b6;
}

.badge-gray {
  background: #f4f4f5;
  color: #52525b;
}

/* Avatar */
.avatar {
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
  box-shadow: 0 0 0 1px rgba(0,0,0,0.08);
}

/* Kanban card */
.kanban-card {
  background: white;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  padding: 14px;
  cursor: grab;
  transition: all 0.15s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}

.kanban-card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transform: translateY(-1px);
}

/* Input */
.input {
  width: 100%;
  padding: 8px 14px;
  background: white;
  border: 1.5px solid #e4e4e7;
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-primary);
  transition: all 0.15s ease;
  outline: none;
}

.input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.input::placeholder {
  color: #a1a1aa;
}

/* Button */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  border: none;
  outline: none;
}

.btn-primary {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.45);
}

.btn-secondary {
  background: white;
  color: #09090b;
  border: 1.5px solid #e4e4e7;
}

.btn-secondary:hover {
  background: #fafafa;
  border-color: #d4d4d8;
}

/* Shimmer loading */
.shimmer {
  background: linear-gradient(90deg, #f4f4f5 25%, #e4e4e7 50%, #f4f4f5 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

/* Notification dot */
.notification-dot {
  width: 8px;
  height: 8px;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid white;
}

/* Timeline line */
.timeline-line {
  position: absolute;
  left: 15px;
  top: 32px;
  bottom: 0;
  width: 1px;
  background: linear-gradient(to bottom, #e4e4e7, transparent);
}

/* Stat card gradient borders */
.stat-card {
  position: relative;
  background: white;
  border-radius: 14px;
  padding: 20px;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 14px;
  padding: 1px;
  background: linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.1), transparent);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}

/* Tooltip */
.tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background: #18181b;
  color: white;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s;
}

/* Table */
.table-row {
  border-bottom: 1px solid #f4f4f5;
  transition: background 0.1s ease;
}

.table-row:hover {
  background: #fafafa;
}

/* Sidebar nav item */
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--sidebar-text);
  cursor: pointer;
  transition: all 0.15s ease;
  text-decoration: none;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.07);
  color: white;
}

.nav-item.active {
  background: rgba(99, 102, 241, 0.2);
  color: #a5b8fc;
}

.nav-item.active .nav-icon {
  color: #818cf8;
}

/* Chart container */
.chart-container {
  background: white;
  border-radius: 14px;
  border: 1px solid #e4e4e7;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}

/* Priority dot */
.priority-high { color: #ef4444; }
.priority-medium { color: #f59e0b; }
.priority-low { color: #10b981; }

/* Gantt bars */
.gantt-bar {
  height: 28px;
  border-radius: 6px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  opacity: 0.85;
  cursor: pointer;
  transition: all 0.15s ease;
}

.gantt-bar:hover {
  opacity: 1;
  transform: scaleY(1.05);
}

/* Custom checkbox */
.custom-checkbox {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid #d4d4d8;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
  flex-shrink: 0;
}

.custom-checkbox.checked {
  background: #6366f1;
  border-color: #6366f1;
}
