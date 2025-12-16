# Smart Family Calendar (Prototype)

## Overview
Smart Family Calendar is a **China-first family organization app** inspired by Skylight and FamCal.  
It supports **both Gregorian and authentic Chinese lunar calendars**, allowing families to coordinate schedules, chores, and rewards in one shared space.

This prototype focuses on validating:
- Dual calendar systems (Gregorian + Lunar)
- Family-shared scheduling
- Cultural correctness for Chinese users
- Android-first design patterns

---

## Core Features
- **Dual Calendar System**
  - Gregorian calendar for standard scheduling
  - Authentic Chinese lunar calendar (true lunar months, leap months, solar terms)
- **Calendar System Toggle** (公历 / 农历)
- **Family Event Display**
- **Role-based UI** (parent vs child)
- **Traditional Lunar UI Mode** (red-themed dashboard)
- Events are stored in Gregorian time and rendered correctly in both systems

---

## Tech Stack
- **Frontend:** React + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Date Utilities:** date-fns
- **Chinese Lunar Calendar:** lunar-javascript
- **Icons:** lucide-react

> No backend is required to run the prototype.

---

## Getting Started

### Prerequisites
- **Node.js (LTS)**  
  https://nodejs.org

Verify installation:
```bash
node -v
npm -v
