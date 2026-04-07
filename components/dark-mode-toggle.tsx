"use client"

import { Moon, Sun } from "lucide-react"
import { useDarkMode } from "./dark-mode-provider"
import { cn } from "@/lib/utils"

export function DarkModeToggle() {
  const { theme, toggleTheme } = useDarkMode()

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative p-2.5 rounded-xl transition-all duration-500",
        "bg-secondary border border-border hover:border-primary/50",
        "group overflow-hidden"
      )}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {/* Animated background */}
      <div
        className={cn(
          "absolute inset-0 transition-transform duration-500 rounded-xl",
          theme === "dark"
            ? "bg-gradient-to-br from-indigo-900/50 via-purple-900/30 to-blue-900/50 translate-y-0"
            : "bg-gradient-to-br from-amber-400/30 via-orange-400/20 to-yellow-400/30 -translate-y-full"
        )}
      />

      {/* Stars for dark mode */}
      {theme === "dark" && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1 left-1 w-0.5 h-0.5 bg-white rounded-full animate-pulse" />
          <div className="absolute top-2 right-2 w-0.5 h-0.5 bg-white rounded-full animate-pulse delay-100" />
          <div className="absolute bottom-2 left-2 w-0.5 h-0.5 bg-white rounded-full animate-pulse delay-200" />
        </div>
      )}

      {/* Icon container with rotation */}
      <div className="relative w-5 h-5">
        {/* Sun icon */}
        <Sun
          className={cn(
            "absolute inset-0 w-5 h-5 transition-all duration-500",
            theme === "light"
              ? "rotate-0 scale-100 text-amber-500"
              : "rotate-90 scale-0 text-amber-500"
          )}
        />
        {/* Moon icon */}
        <Moon
          className={cn(
            "absolute inset-0 w-5 h-5 transition-all duration-500",
            theme === "dark"
              ? "rotate-0 scale-100 text-indigo-300"
              : "-rotate-90 scale-0 text-indigo-300"
          )}
        />
      </div>

      {/* Hover glow effect */}
      <div
        className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl",
          theme === "dark"
            ? "shadow-[inset_0_0_20px_rgba(129,140,248,0.3)]"
            : "shadow-[inset_0_0_20px_rgba(251,191,36,0.3)]"
        )}
      />
    </button>
  )
}
