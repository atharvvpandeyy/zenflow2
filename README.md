# ⚡ ZenFlow — Premium Personal Productivity Planner

A beautiful, minimal productivity planner built with React + Tailwind CSS.

## Features
- 📅 Monthly calendar with completion heatmap
- ✅ Daily task checklist (Running, Gym, 3 Study sessions)
- 🌿 Sunday auto-detection (Rest Day logic)
- 📓 Daily journal / notes section
- 📊 Analytics: streaks, weekly bars, monthly stats
- 💾 Auto-saves to localStorage (no backend needed)
- 🌙 Dark theme with glassmorphism UI

## Quick Start

```bash
npm install
npm run dev
```

Then open: http://localhost:5173

## Tech Stack
- React 18 + Vite
- Tailwind CSS 3
- date-fns
- lucide-react icons
- localStorage for persistence

## Project Structure
```
src/
  components/
    App.jsx          — Root, global state
    Calendar.jsx     — Monthly grid with heatmap
    DayPanel.jsx     — Day modal with tasks + notes
    TaskItem.jsx     — Individual task row
    Analytics.jsx    — Stats, streaks, charts
    ProgressRing.jsx — SVG circular progress
    Sidebar.jsx      — Desktop navigation
    MobileNav.jsx    — Mobile bottom nav
  hooks/
    useStorage.js    — localStorage hook
  utils/
    index.js         — Date utils, task config, calculations
```
