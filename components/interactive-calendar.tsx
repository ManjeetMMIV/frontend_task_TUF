"use client"

/**
 * InteractiveCalendar Component
 * 
 * Monthly calendar viewer for tracking coding progress and daily tasks.
 */

import { useState, useMemo, useCallback, useEffect } from "react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react"
import { FlipCard } from "./flip-card"
import { TaskModal } from "./task-modal"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** A single task that a user needs to complete */
interface Task {
  id: string
  title: string
  completed: boolean
  category: "dsa" | "system-design" | "core-cs" | "fitness" // Yes, fitness matters too!
}

/** All the data we store for each day */
interface DayData {
  tasks: Task[]
  isCompleted: boolean // True when ALL tasks for this day are done
}

// Constants and lookup data

/**
 * Indian Holidays for 2026
 * We mark these special days on the calendar so users know
 * when they might have extra time to practice (or take a break!)
 */
const holidays: Record<string, string> = {
  "2026-01-01": "New Year's Day",
  "2026-01-14": "Makar Sankranti",
  "2026-01-26": "Republic Day",
  "2026-03-14": "Holi",
  "2026-04-02": "Ram Navami",
  "2026-04-14": "Ambedkar Jayanti",
  "2026-05-01": "May Day",
  "2026-05-23": "Buddha Purnima",
  "2026-06-27": "Eid ul-Fitr",
  "2026-07-06": "Rath Yatra",
  "2026-08-15": "Independence Day",
  "2026-08-16": "Janmashtami",
  "2026-09-02": "Eid ul-Adha",
  "2026-10-01": "Muharram",
  "2026-10-02": "Gandhi Jayanti",
  "2026-10-20": "Dussehra",
  "2026-11-07": "Diwali",
  "2026-11-14": "Children's Day",
  "2026-12-25": "Christmas",
}

// Week starts on Monday because that's how professionals roll
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

// Helper utilities

/**
 * Gets a task name based on the day and category
 * We use deterministic selection (not random) to avoid hydration errors
 * between server and client rendering
 */
const getTaskForDay = (dayIndex: number, taskIndex: number, category: Task["category"]): string => {
  // Real tasks that coding enthusiasts actually work on
  const tasks: Record<Task["category"], string[]> = {
    dsa: [
      "Solve 2 LeetCode problems", 
      "Complete Binary Tree section", 
      "Practice DP problems", 
      "Array manipulation"
    ],
    "system-design": [
      "Study Load Balancing", 
      "Design Twitter", 
      "Review Caching strategies", 
      "Database sharding"
    ],
    "core-cs": [
      "OS Concepts revision", 
      "DBMS normalization", 
      "Network protocols", 
      "Computer architecture"
    ],
    fitness: [
      "30 min workout", 
      "Morning run", 
      "Yoga session", 
      "Evening walk"
    ],
  }
  
  const categoryTasks = tasks[category]
  // Simple math to pick a task - no randomness means no hydration issues!
  const index = (dayIndex + taskIndex) % categoryTasks.length
  return categoryTasks[index]
}

/**
 * Generator for initial sample data
 */
const generateSampleData = (): Record<string, DayData> => {
  const data: Record<string, DayData> = {}
  const today = new Date()
  
  // Fill in the past 30 days with realistic-looking data
  for (let i = 1; i <= 30; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]
    
    // Skip some days to make it look realistic (nobody is perfect!)
    // We skip every 3rd day and the 2nd day of each week
    if (i % 3 !== 0 && i % 7 !== 2) {
      const taskCount = (i % 4) + 1 // Between 1-4 tasks per day
      const tasks: Task[] = []
      const categories: Task["category"][] = ["dsa", "system-design", "core-cs", "fitness"]
      
      for (let j = 0; j < taskCount; j++) {
        tasks.push({
          id: `${dateStr}-${j}`,
          title: getTaskForDay(i, j, categories[j % 4]),
          // Most tasks are completed, but not all (keeps it realistic)
          completed: !((i + j) % 5 === 0),
          category: categories[j % 4],
        })
      }
      
      data[dateStr] = {
        tasks,
        isCompleted: tasks.length > 0 && tasks.every((t) => t.completed),
      }
    }
  }
  
  return data
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function InteractiveCalendar() {
  // -------------------------------------------------------------------------
  // STATE MANAGEMENT - All the data our calendar needs to remember
  // -------------------------------------------------------------------------
  
  const [currentDate, setCurrentDate] = useState<Date | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [dayData, setDayData] = useState<Record<string, DayData>>({})
  const [isClient, setIsClient] = useState(false) // Are we running in the browser?
  
  // -------------------------------------------------------------------------
  // INITIALIZATION - Set things up when the component first loads
  // -------------------------------------------------------------------------
  
  /**
   * We wait until we're on the client side before initializing dates
   * This prevents the dreaded "hydration mismatch" error that happens
   * when server and client render different content
   */
  useEffect(() => {
    setIsClient(true)
    setCurrentDate(new Date())
    setDayData(generateSampleData())
  }, [])
  
  // -------------------------------------------------------------------------
  // COMPUTED VALUES - These update automatically when dependencies change
  // -------------------------------------------------------------------------
  
  // Use a fixed date for SSR, real date on client
  const today = useMemo(() => (isClient ? new Date() : new Date(2026, 3, 7)), [isClient])
  
  // Which month and year are we looking at?
  const currentYear = currentDate?.getFullYear() ?? 2026
  const currentMonth = currentDate?.getMonth() ?? 3 // April (0-indexed)
  
  /**
   * Build the grid of days for the current month view
   * This includes padding days from previous/next months to fill the grid
   */
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
    
    // Figure out which day of the week we start on
    // JavaScript thinks Sunday is 0, but we want Monday to be 0
    let startDay = firstDayOfMonth.getDay()
    startDay = startDay === 0 ? 6 : startDay - 1 // Convert Sunday-first to Monday-first
    
    const daysInMonth = lastDayOfMonth.getDate()
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate()
    
    const days: { date: Date; isCurrentMonth: boolean }[] = []
    
    // Add "ghost" days from previous month to fill the first row
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(currentYear, currentMonth - 1, daysInPrevMonth - i),
        isCurrentMonth: false,
      })
    }
    
    // Add all days of the current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: new Date(currentYear, currentMonth, i),
        isCurrentMonth: true,
      })
    }
    
    // Add "ghost" days from next month to complete the grid (6 rows x 7 days = 42)
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: new Date(currentYear, currentMonth + 1, i),
        isCurrentMonth: false,
      })
    }
    
    return days
  }, [currentYear, currentMonth])
  
  // -------------------------------------------------------------------------
  // STREAK CALCULATION - The fun gamification part!
  // -------------------------------------------------------------------------
  
  /**
   * Streak logic
   */
  const calculateStreak = useCallback((date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    const data = dayData[dateStr]
    
    // No completed tasks? No streak for you!
    if (!data?.isCompleted) return { isStreak: false, count: 0 }
    
    let count = 1
    const checkDate = new Date(date)
    
    // Count backwards to see how many consecutive days we've got
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1)
      const prevDateStr = checkDate.toISOString().split("T")[0]
      const prevData = dayData[prevDateStr]
      
      if (prevData?.isCompleted) {
        count++
      } else {
        break // Streak broken! Time to start over
      }
    }
    
    return { isStreak: count >= 2, count }
  }, [dayData])
  
  // -------------------------------------------------------------------------
  // NAVIGATION - Move around the calendar
  // -------------------------------------------------------------------------
  
  /** Jump to the previous or next month */
  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      if (!prev) return prev
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(newDate.getMonth() - 1)
      } else {
        newDate.setMonth(newDate.getMonth() + 1)
      }
      return newDate
    })
  }
  
  /** Quickly jump back to today's date */
  const goToToday = () => {
    if (isClient) {
      setCurrentDate(new Date())
    }
  }
  
  // -------------------------------------------------------------------------
  // HELPER FUNCTIONS - Small utilities for the component
  // -------------------------------------------------------------------------
  
  /** Check if a date falls on a holiday */
  const getHoliday = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return holidays[dateStr]
  }
  
  /** Handle when user clicks on a day */
  const handleDayClick = (date: Date) => {
    setSelectedDate(date)
  }
  
  /** Check if two dates are the same day */
  const isToday = (date: Date) => {
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }
  
  // -------------------------------------------------------------------------
  // TASK MANAGEMENT - CRUD operations for tasks
  // -------------------------------------------------------------------------
  
  /** Add a new task to a specific day */
  const handleAddTask = (task: Omit<Task, "id">) => {
    if (!selectedDate) return
    
    const dateStr = selectedDate.toISOString().split("T")[0]
    const newTask: Task = {
      ...task,
      id: `${dateStr}-${Date.now()}`, // Unique ID using timestamp
    }
    
    setDayData((prev) => {
      const existing = prev[dateStr] || { tasks: [], isCompleted: false }
      const updatedTasks = [...existing.tasks, newTask]
      return {
        ...prev,
        [dateStr]: {
          tasks: updatedTasks,
          isCompleted: updatedTasks.every((t) => t.completed),
        },
      }
    })
  }
  
  /** Toggle a task between completed and not completed */
  const handleToggleTask = (taskId: string) => {
    if (!selectedDate) return
    
    const dateStr = selectedDate.toISOString().split("T")[0]
    
    setDayData((prev) => {
      const existing = prev[dateStr]
      if (!existing) return prev
      
      const updatedTasks = existing.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
      
      return {
        ...prev,
        [dateStr]: {
          tasks: updatedTasks,
          isCompleted: updatedTasks.length > 0 && updatedTasks.every((t) => t.completed),
        },
      }
    })
  }
  
  /** Remove a task from a day */
  const handleDeleteTask = (taskId: string) => {
    if (!selectedDate) return
    
    const dateStr = selectedDate.toISOString().split("T")[0]
    
    setDayData((prev) => {
      const existing = prev[dateStr]
      if (!existing) return prev
      
      const updatedTasks = existing.tasks.filter((t) => t.id !== taskId)
      
      return {
        ...prev,
        [dateStr]: {
          tasks: updatedTasks,
          isCompleted: updatedTasks.length > 0 && updatedTasks.every((t) => t.completed),
        },
      }
    })
  }
  
  // -------------------------------------------------------------------------
  // RENDER - The actual UI!
  // -------------------------------------------------------------------------
  
  // Show a nice skeleton while we wait for client-side hydration
  if (!isClient) {
    return (
      <div className="glass rounded-2xl overflow-hidden animate-pulse">
        <div className="p-4 border-b border-border">
          <div className="h-8 w-48 bg-muted rounded" />
        </div>
        <div className="grid grid-cols-7 border-b border-border">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="py-3 flex justify-center">
              <div className="h-4 w-8 bg-muted rounded" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 p-2">
          {Array.from({ length: 42 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-xl bg-card border border-border"
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="glass rounded-[2rem] overflow-hidden relative shadow-2xl border border-white/5 group/calendar">
        {/* Animated background glows */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none group-hover/calendar:bg-primary/30 transition-colors duration-1000" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-chart-2/20 blur-[100px] rounded-full pointer-events-none group-hover/calendar:bg-chart-2/30 transition-colors duration-1000" />
        
        {/* ============== CALENDAR HEADER ============== */}
        <div className="p-6 md:p-8 border-b border-white/5 relative bg-white/[0.02]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            {/* Month and Year Display */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary shadow-inner border border-primary/20">
                <CalendarIcon className="w-6 h-6" />
              </div>
              <div className="relative">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl md:text-4xl font-black tracking-tighter bg-gradient-to-br from-foreground via-foreground to-foreground/50 bg-clip-text text-transparent uppercase">
                    {MONTHS[currentMonth]}
                  </h2>
                  <span className="text-2xl md:text-3xl font-light text-muted-foreground/40 tabular-nums">
                    {currentYear}
                  </span>
                </div>
                {/* Decorative bar */}
                <div className="h-1 w-12 bg-primary rounded-full mt-1 shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
              </div>
            </div>
            
            {/* Navigation Controls */}
            <div className="flex items-center gap-3">
              {/* Jump to Today Button */}
              <button
                onClick={goToToday}
                className="group/today px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border/50 hover:border-primary shadow-sm flex items-center gap-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover/today:bg-primary-foreground animate-pulse" />
                <span>Today</span>
              </button>
              
              {/* Previous/Next Month Buttons */}
              <div className="flex items-center bg-muted/30 rounded-xl p-1 border border-border/50 shadow-inner">
                <button
                  onClick={() => navigateMonth("prev")}
                  className="p-2.5 rounded-lg hover:bg-background hover:shadow-md transition-all duration-200 text-muted-foreground hover:text-foreground"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="w-px h-4 bg-border/50 mx-1" />
                <button
                  onClick={() => navigateMonth("next")}
                  className="p-2.5 rounded-lg hover:bg-background hover:shadow-md transition-all duration-200 text-muted-foreground hover:text-foreground"
                  aria-label="Next month"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* ============== WEEKDAY HEADERS ============== */}
        <div className="grid grid-cols-7 border-b border-white/5 bg-muted/20">
          {WEEKDAYS.map((day, index) => (
            <div
              key={day}
              className={cn(
                "py-4 text-center text-[10px] md:text-xs font-black uppercase tracking-[0.2em]",
                index >= 5 ? "text-primary/70" : "text-muted-foreground/50"
              )}
            >
              <span className="hidden sm:inline">{day}</span>
              <span className="sm:hidden">{day.charAt(0)}</span>
            </div>
          ))}
        </div>
        
        {/* ============== THE CALENDAR GRID ============== */}
        <div className="grid grid-cols-7 gap-2 md:gap-3 p-4 md:p-6 bg-gradient-to-b from-transparent to-white/[0.02]">
          {calendarDays.map(({ date, isCurrentMonth }, index) => {
            const dateStr = date.toISOString().split("T")[0]
            const data = dayData[dateStr]
            const holiday = getHoliday(date)
            const streak = calculateStreak(date)
            
            return (
              <FlipCard
                key={index}
                day={date.getDate()}
                isToday={isToday(date)}
                isCompleted={data?.isCompleted || false}
                isStreak={streak.isStreak}
                streakCount={streak.count}
                isHoliday={!!holiday}
                holidayName={holiday}
                isCurrentMonth={isCurrentMonth}
                onClick={() => handleDayClick(date)}
                tasks={data?.tasks || []}
              />
            )
          })}
        </div>
        
        {/* ============== LEGEND ============== */}
        <div className="p-6 border-t border-white/5 bg-muted/10">
          <div className="flex flex-wrap items-center justify-center gap-8 text-[10px] font-bold uppercase tracking-widest">
            <div className="flex items-center gap-3 group/leg cursor-default">
              <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.4)] group-hover/leg:scale-125 transition-transform" />
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">Completed</span>
            </div>
            <div className="flex items-center gap-3 group/leg cursor-default">
              <div className="w-2.5 h-2.5 rounded-full bg-destructive/60 shadow-[0_0_10px_rgba(var(--destructive),0.4)] group-hover/leg:scale-125 transition-transform" />
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">Holiday</span>
            </div>
            <div className="flex items-center gap-3 group/leg cursor-default">
              <div className="w-2.5 h-2.5 rounded-full bg-background border-2 border-primary group-hover/leg:scale-125 transition-transform glow-pulse" />
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">Today</span>
            </div>
            <div className="flex items-center gap-3 group/leg cursor-default">
              <span className="text-sm group-hover/leg:scale-125 transition-transform">🔥</span>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">Streak</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* ============== TASK MODAL ============== */}
      {/* This pops up when you click on a day to manage tasks */}
      <TaskModal
        isOpen={!!selectedDate}
        onClose={() => setSelectedDate(null)}
        date={selectedDate || new Date()}
        tasks={
          selectedDate
            ? dayData[selectedDate.toISOString().split("T")[0]]?.tasks || []
            : []
        }
        onAddTask={handleAddTask}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </>
  )
}
