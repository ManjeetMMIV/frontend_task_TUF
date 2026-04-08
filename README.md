# TakeUforward Coding Dashboard

A premium, state-of-the-art coding tracker designed to help developers stay consistent and master DSA, System Design, and Core CS. 

**Live Demo:** [https://frontend-task-tuf.vercel.app](https://frontend-task-tuf.vercel.app)

## 🚀 Key Features

- **Interactive Coding Calendar**: A highly visual month-by-month tracker for daily problems, featuring task-reveal animations and holiday indicators.
- **Streak Gamification**: Dynamic streak counters (Current vs. Best) with "On Fire" animations to drive consistency.
- **Premium Streak Leaderboard**: A compact, high-performance leaderboard showing top performers with premium rank icons (Gold/Silver/Bronze) and trend indicators.
- **Dynamic 3D UI**: Immersive network backgrounds powered by Vanta.js that adapt to selected brand themes.
- **Multi-Theme Support**: Toggle between signature orange, cyan, purple, green, and pink themes with full Dark/Light mode synchronization.
- **Responsive Navigation**: A perfectly centered, mobile-optimized navigation system designed with modern grid layouts.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Vanta.js](https://www.vantajs.com/)
- **Deployment**: [Vercel](https://vercel.com/)

## 🏗️ Project Architecture

The project follows a modular, component-based architecture for maximum maintainability:
- `/components`: Atomic UI elements and complex functional components (Calendar, Leaderboard).
- `/app`: Routing and page-level logic using Next.js App Router patterns.
- `/styles`: Global design tokens and theme configurations.

## 💻 Getting Started

First, install the dependencies:

```bash
npm install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📄 License

This project was built as part of the TakeUforward Frontend Engineering assessment.
