"use client"

/**
 * MiniLeaderboard Component
 * 
 * Displays top users by streak length with position icons and company badges.
 */

import { cn } from "@/lib/utils"
import { Crown, Medal, TrendingUp, ArrowUp, ArrowDown, Minus } from "lucide-react"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** A user on the leaderboard */
interface LeaderboardUser {
  id: string
  name: string
  avatar: string        // Single letter for simple avatar
  streak: number        // How many days in their current streak
  position: number      // Their rank on the leaderboard
  trend: "up" | "down" | "same"  // Are they rising, falling, or holding?
  company?: string      // Optional company badge (flex on 'em)
}

// Mock data for community leaderboard
const mockUsers: LeaderboardUser[] = [
  { 
    id: "1", 
    name: "Striver", 
    avatar: "S", 
    streak: 365,  // A whole year! Legend.
    position: 1, 
    trend: "same", 
    company: "Google" 
  },
  { 
    id: "2", 
    name: "Raj Kumar", 
    avatar: "R", 
    streak: 156, 
    position: 2, 
    trend: "up", 
    company: "Amazon" 
  },
  { 
    id: "3", 
    name: "Priya S.", 
    avatar: "P", 
    streak: 89, 
    position: 3, 
    trend: "up", 
    company: "Microsoft" 
  },
  { 
    id: "4", 
    name: "You", // This is the current user
    avatar: "Y", 
    streak: 42,  // Hitchhiker's reference :)
    position: 4, 
    trend: "up"  // Always show the user as trending up (positive reinforcement)
  },
  { 
    id: "5", 
    name: "Amit K.", 
    avatar: "A", 
    streak: 38, 
    position: 5, 
    trend: "down" 
  },
]

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function MiniLeaderboard() {
  /**
   * Icon handler for ranks
   */
  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return (
          <div className="relative group/icon">
            <div className="absolute -inset-1 bg-yellow-500/20 blur-sm rounded-full opacity-0 group-hover/icon:opacity-100 transition-opacity" />
            <Crown className="w-5 h-5 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] relative" />
          </div>
        )
      case 2:
        return (
          <div className="relative group/icon">
            <Medal className="w-5 h-5 text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.5)]" />
          </div>
        )
      case 3:
        return (
          <div className="relative group/icon">
            <Medal className="w-5 h-5 text-amber-600 drop-shadow-[0_0_8px_rgba(217,119,6,0.5)]" />
          </div>
        )
      default:
        return (
          <span className="w-5 h-5 text-xs font-bold text-muted-foreground/60 flex items-center justify-center">
            {position}
          </span>
        )
    }
  }

  /**
   * Trend helpers
   */
  const getTrendIcon = (trend: "up" | "down" | "same") => {
    switch (trend) {
      case "up":
        return (
          <div className="flex items-center gap-0.5 text-green-500">
            <ArrowUp className="w-3 h-3" />
            <span className="text-[10px] font-bold">UP</span>
          </div>
        )
      case "down":
        return (
          <div className="flex items-center gap-0.5 text-red-500">
            <ArrowDown className="w-3 h-3" />
            <span className="text-[10px] font-bold">DN</span>
          </div>
        )
      default:
        return <Minus className="w-3 h-3 text-muted-foreground/40" />
    }
  }

  return (
    <div className="glass rounded-2xl p-5 border border-white/5 shadow-xl transition-all duration-500 hover:shadow-primary/5">
      {/* ============== HEADER ============== */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight">Streak Leaderboard</h3>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Top Performers</p>
          </div>
        </div>
        <div className="px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
          This Month
        </div>
      </div>

      {/* ============== USER LIST ============== */}
      <div className="space-y-3">
        {mockUsers.map((user) => (
          <div
            key={user.id}
            className={cn(
              "flex items-center gap-4 p-2.5 rounded-xl transition-all duration-300 relative group overflow-hidden",
              "hover:bg-muted/40 hover:translate-x-1",
              // Highlight the current user's row
              user.name === "You" 
                ? "bg-primary/10 ring-1 ring-primary/30" 
                : "border border-transparent hover:border-border/50"
            )}
          >
            {/* Animated background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Position indicator (crown, medal, or number) */}
            <div className="w-8 flex justify-center shrink-0">
              {getPositionIcon(user.position)}
            </div>

            {/* Avatar circle */}
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-black shrink-0 shadow-inner overflow-hidden relative",
                // Special styling for top positions and current user
                user.position === 1
                  ? "bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-700 text-yellow-950"
                  : user.name === "You"
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {user.avatar}
              {user.position === 1 && (
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
              )}
            </div>

            {/* Name and optional company badge */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-col">
                <span
                  className={cn(
                    "font-bold text-sm truncate",
                    user.name === "You" ? "text-primary" : "text-foreground/90"
                  )}
                >
                  {user.name}
                </span>
                {/* Company badge - shows where the top performers work */}
                {user.company && (
                  <span className="text-[10px] font-mono text-muted-foreground/70 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                    {user.company}
                  </span>
                )}
              </div>
            </div>

            {/* Streak count and trend */}
            <div className="flex flex-col items-end gap-1 shrink-0">
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-black tabular-nums">{user.streak}</span>
                <span className="text-[9px] font-bold text-muted-foreground uppercase opacity-70">days</span>
              </div>
              {getTrendIcon(user.trend)}
            </div>
          </div>
        ))}
      </div>

      {/* ============== VIEW MORE BUTTON ============== */}
      <button className="w-full mt-6 group/btn">
        <div className="relative flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-primary/20 bg-primary/5 text-xs font-bold text-primary transition-all duration-300 group-hover/btn:bg-primary group-hover/btn:text-primary-foreground group-hover/btn:border-primary group-hover/btn:shadow-lg group-hover/btn:shadow-primary/20 overflow-hidden">
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
          <span className="relative">View Full Leaderboard</span>
          <ArrowUp className="w-3 h-3 rotate-45 relative group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </div>
      </button>
    </div>
  )
}
