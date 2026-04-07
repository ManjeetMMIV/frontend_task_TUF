"use client"

/**
 * StreakCounter Component
 * 
 * Displays user performance metrics including current/best streaks 
 * and monthly goal progress.
 */

import { cn } from "@/lib/utils"
import { Flame, Trophy, Target, Zap } from "lucide-react"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface StreakCounterProps {
  currentStreak: number    // How many days in a row they've completed tasks
  longestStreak: number    // Their all-time best streak
  totalCompleted: number   // Total tasks completed this month
  monthlyGoal: number      // What they're aiming for this month
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function StreakCounter({
  currentStreak,
  longestStreak,
  totalCompleted,
  monthlyGoal,
}: StreakCounterProps) {
  // Calculate percentage towards monthly goal (capped at 100%)
  const goalProgress = Math.min((totalCompleted / monthlyGoal) * 100, 100)

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      
      {/* Current Streak */}
      <div className="glass rounded-xl p-4 relative overflow-hidden group hover:scale-105 transition-transform">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
        <div className="relative">
          {/* Icon and label */}
          <div className="flex items-center gap-2 mb-2">
            <div className={cn(
              "p-2 rounded-lg bg-primary/20",
              // Extra fire animation when on a 7+ day streak!
              currentStreak >= 7 && "animate-flicker"
            )}>
              <Flame className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Current</span>
          </div>
          
          {/* The big number - this is what they're proud of */}
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold gradient-text">{currentStreak}</span>
            <span className="text-xs text-muted-foreground">days</span>
          </div>
          
          {/* Special message for impressive streaks */}
          {currentStreak >= 7 && (
            <div className="mt-2 flex items-center gap-1 text-xs text-primary">
              <Zap className="w-3 h-3" />
              <span>On fire!</span>
            </div>
          )}
        </div>
      </div>

      {/* Longest Streak */}
      <div className="glass rounded-xl p-4 relative overflow-hidden group hover:scale-105 transition-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            {/* Trophy because they earned it */}
            <div className="p-2 rounded-lg bg-yellow-500/20">
              <Trophy className="w-4 h-4 text-yellow-500" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Best</span>
          </div>
          
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-yellow-500">{longestStreak}</span>
            <span className="text-xs text-muted-foreground">days</span>
          </div>
          
          {/* Celebrate when they're about to break their record! */}
          {currentStreak >= longestStreak && currentStreak > 0 && (
            <div className="mt-2 text-xs text-yellow-500 font-medium">
              New record!
            </div>
          )}
        </div>
      </div>

      {/* Total Completed */}
      <div className="glass rounded-xl p-4 relative overflow-hidden group hover:scale-105 transition-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            {/* Target icon for goals */}
            <div className="p-2 rounded-lg bg-green-500/20">
              <Target className="w-4 h-4 text-green-500" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Completed</span>
          </div>
          
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-green-500">{totalCompleted}</span>
            <span className="text-xs text-muted-foreground">tasks</span>
          </div>
        </div>
      </div>

      {/* Monthly Goal Progress */}
      <div className="glass rounded-xl p-4 relative overflow-hidden group hover:scale-105 transition-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            {/* Lightning bolt for energy/motivation */}
            <div className="p-2 rounded-lg bg-blue-500/20">
              <Zap className="w-4 h-4 text-blue-500" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">Goal</span>
          </div>
          
          {/* Percentage is more motivating than raw numbers here */}
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-3xl font-bold text-blue-500">{Math.round(goalProgress)}%</span>
          </div>
          
          {/* The actual progress bar */}
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${goalProgress}%` }}
            />
          </div>
          
          {/* Shows the actual numbers below the bar */}
          <div className="mt-1 text-[10px] text-muted-foreground">
            {totalCompleted}/{monthlyGoal} this month
          </div>
        </div>
      </div>
    </div>
  )
}
