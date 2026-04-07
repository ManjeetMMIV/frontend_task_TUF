"use client"

/**
 * TaskModal Component
 * 
 * This popup appears when you click on a day in the calendar.
 * It's where the magic happens - users can add, complete, and delete tasks!
 * 
 * Features:
 * - Add new tasks with categories (DSA, System Design, Core CS, Fitness)
 * - Check off completed tasks with satisfying animations
 * - Delete tasks you no longer need
 * - See progress at a glance
 * 
 * Why categories?
 * Interview prep isn't just about coding! We include:
 * - DSA: The bread and butter of tech interviews
 * - System Design: For senior roles
 * - Core CS: OS, DBMS, Networks - often asked in interviews
 * - Fitness: Because a healthy body = healthy mind (trust me on this)
 */

import { useState } from "react"
import { cn } from "@/lib/utils"
import { X, Plus, Check, Trash2, Code, Book, Brain, Dumbbell } from "lucide-react"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** A single task with all its properties */
interface Task {
  id: string
  title: string
  completed: boolean
  category: "dsa" | "system-design" | "core-cs" | "fitness"
}

/** Props for the TaskModal component */
interface TaskModalProps {
  isOpen: boolean                                    // Is the modal visible?
  onClose: () => void                               // Function to close the modal
  date: Date                                         // Which day are we managing?
  tasks: Task[]                                      // Current tasks for this day
  onAddTask: (task: Omit<Task, "id">) => void       // Add a new task
  onToggleTask: (taskId: string) => void            // Mark task complete/incomplete
  onDeleteTask: (taskId: string) => void            // Remove a task
}

// ============================================================================
// CONSTANTS
// ============================================================================

/**
 * Task categories with their icons and colors
 * Each category has a distinct look so users can quickly identify them
 */
const categories = [
  { id: "dsa", label: "DSA", icon: Code, color: "text-green-500" },
  { id: "system-design", label: "System Design", icon: Brain, color: "text-blue-500" },
  { id: "core-cs", label: "Core CS", icon: Book, color: "text-purple-500" },
  { id: "fitness", label: "Fitness", icon: Dumbbell, color: "text-orange-500" },
] as const

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function TaskModal({
  isOpen,
  onClose,
  date,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: TaskModalProps) {
  // Track what the user is typing for a new task
  const [newTaskTitle, setNewTaskTitle] = useState("")
  // Track which category is selected for new tasks
  const [selectedCategory, setSelectedCategory] = useState<Task["category"]>("dsa")

  // Don't render anything if the modal is closed
  if (!isOpen) return null

  /**
   * Handle adding a new task
   * Validates that the title isn't empty, then calls the parent's onAddTask
   */
  const handleAddTask = () => {
    // Don't add empty tasks!
    if (!newTaskTitle.trim()) return
    
    onAddTask({
      title: newTaskTitle,
      completed: false,
      category: selectedCategory,
    })
    
    // Clear the input for the next task
    setNewTaskTitle("")
  }

  /**
   * Format the date nicely for display
   * Example: "Monday, April 7, 2026"
   */
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  /**
   * Get the icon component for a task's category
   * Returns the colored icon ready to render
   */
  const getCategoryIcon = (category: Task["category"]) => {
    const cat = categories.find((c) => c.id === category)
    if (!cat) return null
    const Icon = cat.icon
    return <Icon className={cn("w-4 h-4", cat.color)} />
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* ============== BACKDROP ============== */}
      {/* Click outside the modal to close it */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* ============== MODAL CONTAINER ============== */}
      <div className="relative w-full max-w-lg glass rounded-2xl border border-border shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* ============== HEADER ============== */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-lg font-bold">Tasks</h2>
            <p className="text-sm text-muted-foreground">{formatDate(date)}</p>
          </div>
          {/* Close button */}
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ============== CONTENT ============== */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          
          {/* ============== ADD TASK FORM ============== */}
          <div className="mb-4">
            {/* Input and Add button */}
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTask()} // Press Enter to add
                placeholder="Add a new task..."
                className="flex-1 px-3 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
              />
              <button
                onClick={handleAddTask}
                disabled={!newTaskTitle.trim()} // Disable if input is empty
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>

            {/* Category selector buttons */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => {
                const Icon = cat.icon
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all",
                      selectedCategory === cat.id
                        ? "bg-primary/20 text-primary border border-primary/50"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                  >
                    <Icon className={cn("w-3 h-3", cat.color)} />
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* ============== TASK LIST ============== */}
          {tasks.length === 0 ? (
            // Empty state - encourage the user to add their first task
            <div className="text-center py-8 text-muted-foreground">
              <Code className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No tasks for this day</p>
              <p className="text-xs">Add your first task above</p>
            </div>
          ) : (
            // List of tasks
            <div className="space-y-2">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-all group",
                    task.completed
                      ? "bg-primary/5 border-primary/20"  // Completed tasks get subtle highlight
                      : "bg-muted/30 border-border hover:border-primary/30"
                  )}
                >
                  {/* Checkbox - click to toggle completion */}
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                      task.completed
                        ? "bg-primary border-primary"
                        : "border-muted-foreground hover:border-primary"
                    )}
                    aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                  >
                    {task.completed && <Check className="w-3 h-3 text-primary-foreground" />}
                  </button>

                  {/* Category icon */}
                  {getCategoryIcon(task.category)}

                  {/* Task title */}
                  <span
                    className={cn(
                      "flex-1 text-sm",
                      task.completed && "line-through text-muted-foreground"
                    )}
                  >
                    {task.title}
                  </span>

                  {/* Delete button - only shows on hover */}
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="p-1 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ============== FOOTER ============== */}
        {/* Shows completion status */}
        <div className="p-4 border-t border-border flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {tasks.filter((t) => t.completed).length} of {tasks.length} completed
          </span>
          
          {/* Celebration message when all tasks are done! */}
          {tasks.length > 0 && tasks.every((t) => t.completed) && (
            <span className="text-sm text-primary font-medium flex items-center gap-1">
              <Check className="w-4 h-4" />
              All done! Great work!
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
