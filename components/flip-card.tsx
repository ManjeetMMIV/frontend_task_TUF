"use client"

/**
 * FlipCard Component
 * 
 * This is what makes each day on the calendar interactive and fun!
 * Click a day and it flips like a playing card to reveal more details.
 * We use CSS 3D transforms for that satisfying flip animation.
 * 
 * Features:
 * - 3D flip animation on click
 * - Fire icon for streaks (because streaks are hot!)
 * - Holiday markers
 * - Task completion indicators
 * - "Today" highlighting so you never lose track
 */

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Flame, CheckCircle2, Gift, Star, Calendar as CalendarIcon, X } from "lucide-react"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface FlipCardProps {
  day: number                    // The day number (1-31)
  isToday: boolean              // Is this today's date?
  isCompleted: boolean          // Did the user complete all tasks?
  isStreak: boolean             // Is this day part of a streak?
  streakCount: number           // How many days in the current streak?
  isHoliday: boolean            // Is this a holiday?
  holidayName?: string          // What holiday is it?
  isCurrentMonth: boolean       // Is this day in the currently viewed month?
  onClick: () => void           // What happens when you click the card
  tasks?: { id: string; title: string; completed: boolean }[]  // Tasks for this day
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function FlipCard({
  day,
  isToday,
  isCompleted,
  isStreak,
  streakCount,
  isHoliday,
  holidayName,
  isCurrentMonth,
  onClick,
  tasks = [],
}: FlipCardProps) {
  // Track whether the card is flipped to show the back
  const [isFlipped, setIsFlipped] = useState(false)

  /**
   * Handle card click
   * Only allow interaction with days in the current month
   * (greyed-out days from other months shouldn't be clickable)
   */
  const handleClick = () => {
    if (!isCurrentMonth) return
    setIsFlipped(!isFlipped)
    onClick()
  }

  // Count how many tasks are done vs total
  const completedTasks = tasks.filter((t) => t.completed).length

  return (
    <div
      className={cn(
        // Enable 3D perspective for the flip effect
        "perspective-1000 w-full aspect-square cursor-pointer group",
        // Fade out days from other months and disable clicking
        !isCurrentMonth && "opacity-30 cursor-not-allowed"
      )}
      onClick={handleClick}
    >
      {/* This wrapper enables the 3D flip transform */}
      <div
        className={cn(
          "relative w-full h-full transition-transform duration-500 preserve-3d",
          isFlipped && "rotate-y-180"
        )}
      >
        {/* ============== FRONT OF CARD ============== */}
        {/* This is what you see by default */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden rounded-xl p-2 flex flex-col items-center justify-center transition-all duration-300",
            "bg-card border border-border hover:border-primary/50 calendar-day",
            "shadow-sm hover:shadow-md",
            // Today gets a special glowing ring
            isToday && "ring-2 ring-primary glow-pulse bg-gradient-to-br from-primary/5 to-transparent",
            // Completed days have a nice gradient background
            isCompleted && "bg-gradient-to-br from-primary/15 to-primary/5 border-primary/40",
            // Streaks get increasingly impressive glows
            isStreak && streakCount >= 3 && "border-primary shadow-[0_0_15px_-3px] shadow-primary/30",
            isStreak && streakCount >= 7 && "shadow-[0_0_20px_-3px] shadow-primary/50",
            // Holidays get a subtle red tint
            isHoliday && "bg-gradient-to-br from-destructive/15 to-transparent border-destructive/40",
            "calendar-cell"
          )}
        >
          {/* Little gift icon for holidays */}
          {isHoliday && (
            <div className="absolute top-1 right-1">
              <Gift className="w-3 h-3 text-destructive animate-flicker" />
            </div>
          )}

          {/* 
            FIRE INDICATOR FOR STREAKS
            3+ day streaks get a fire icon
            7+ day streaks get extra sparkle with a star!
          */}
          {isStreak && streakCount >= 3 && (
            <div className="absolute -top-2 left-1/2 -translate-x-1/2">
              <div className="relative">
                {/* Glowing background behind the flame */}
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-md animate-pulse" />
                <Flame className="w-5 h-5 text-primary animate-flicker drop-shadow-[0_0_8px_var(--primary)]" />
                {/* Extra flair for 7+ day streaks */}
                {streakCount >= 7 && (
                  <>
                    <Star className="absolute -top-1 -right-2 w-3 h-3 text-yellow-400 animate-pulse" />
                    <div className="absolute -inset-1 bg-gradient-to-t from-primary/20 to-transparent rounded-full animate-pulse" />
                  </>
                )}
              </div>
            </div>
          )}

          {/* The actual day number */}
          <span
            className={cn(
              "text-lg font-bold",
              isToday && "gradient-text",
              isCompleted && "text-primary",
              !isCurrentMonth && "text-muted-foreground"
            )}
          >
            {day}
          </span>

          {/* Green checkmark for fully completed days */}
          {isCompleted && (
            <CheckCircle2 className="w-3 h-3 text-primary mt-1" />
          )}

          {/* 
            Mini progress dots for tasks
            Shows up to 3 dots (filled = completed, empty = pending)
            Plus a "+N" indicator if there are more than 3 tasks
          */}
          {tasks.length > 0 && (
            <div className="flex gap-0.5 mt-1">
              {tasks.slice(0, 3).map((task, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    task.completed ? "bg-primary" : "bg-muted-foreground/30"
                  )}
                />
              ))}
              {tasks.length > 3 && (
                <span className="text-[8px] text-muted-foreground">
                  +{tasks.length - 3}
                </span>
              )}
            </div>
          )}

          {/* "TODAY" label so you always know where you are */}
          {isToday && (
            <span className="absolute bottom-1 text-[8px] font-medium text-primary">
              TODAY
            </span>
          )}
        </div>

        {/* ============== BACK OF CARD ============== */}
        {/* This is revealed when you click/flip the card */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden rotate-y-180 rounded-xl p-2 glass overflow-hidden",
            "flex flex-col"
          )}
        >
          {/* Header with day number and close button */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-primary">{day}</span>
            <button
              onClick={(e) => {
                e.stopPropagation() // Don't trigger the card flip
                setIsFlipped(false)
              }}
              className="text-muted-foreground hover:text-foreground p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          </div>

          {/* Show holiday name if it's a holiday */}
          {isHoliday && holidayName && (
            <div className="text-[8px] text-destructive font-medium mb-1 truncate">
              {holidayName}
            </div>
          )}

          {/* Task list preview */}
          {tasks.length > 0 ? (
            <div className="flex-1 overflow-hidden">
              <div className="text-[8px] text-muted-foreground mb-1">
                Tasks ({completedTasks}/{tasks.length})
              </div>
              <div className="space-y-0.5">
                {/* Show first 2 tasks to fit the small space */}
                {tasks.slice(0, 2).map((task) => (
                  <div
                    key={task.id}
                    className={cn(
                      "text-[7px] truncate",
                      task.completed
                        ? "text-primary line-through"
                        : "text-foreground"
                    )}
                  >
                    {task.completed ? "✓" : "○"} {task.title}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // Empty state - no tasks yet
            <div className="flex-1 flex items-center justify-center">
              <CalendarIcon className="w-4 h-4 text-muted-foreground/50" />
            </div>
          )}

          {/* Streak badge at the bottom */}
          {isStreak && (
            <div className="flex items-center gap-1 mt-auto pt-1 border-t border-border/50">
              <Flame className="w-3 h-3 text-primary" />
              <span className="text-[8px] text-primary font-bold">
                {streakCount} day streak!
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
