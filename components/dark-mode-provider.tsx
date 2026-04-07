"use client"

/**
 * DarkModeProvider
 * 
 * This context provider manages the dark/light mode state across the entire app.
 * It's like a light switch for your whole website!
 * 
 * Features:
 * - Persists user preference to localStorage (remembers your choice)
 * - Respects system preference on first visit (if your OS is in dark mode, we follow)
 * - Provides easy-to-use hook for any component to access theme state
 * 
 * Usage:
 *   1. Wrap your app with <DarkModeProvider>
 *   2. Use the useDarkMode() hook anywhere to get/set the theme
 */

import { createContext, useContext, useEffect, useState } from "react"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** The two possible theme states */
type Theme = "dark" | "light"

/** What the context provides to consumers */
interface DarkModeContextType {
  theme: Theme              // Current theme ("dark" or "light")
  toggleTheme: () => void   // Switch between dark and light
  setTheme: (theme: Theme) => void  // Set a specific theme
}

// Create the context with undefined as default (we'll throw an error if used outside provider)
const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined)

// ============================================================================
// PROVIDER COMPONENT
// ============================================================================

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  // Default to dark mode because developers love dark mode (it's science)
  const [theme, setThemeState] = useState<Theme>("dark")
  const [mounted, setMounted] = useState(false)

  /**
   * On first mount, figure out what theme to use
   * Priority: localStorage > system preference > default (dark)
   */
  useEffect(() => {
    setMounted(true)
    
    // First, check if user has a saved preference
    const savedTheme = localStorage.getItem("theme") as Theme | null
    
    // Second, check what the operating system prefers
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    
    if (savedTheme) {
      // User has been here before, use their saved choice
      setThemeState(savedTheme)
    } else if (systemPrefersDark) {
      // First visit and system is in dark mode
      setThemeState("dark")
    } else {
      // First visit and system is in light mode
      setThemeState("light")
    }
  }, [])

  /**
   * When theme changes, update the DOM and save to localStorage
   * We add/remove classes on the html element so CSS can respond
   */
  useEffect(() => {
    if (!mounted) return
    
    const root = document.documentElement
    // Remove both classes first to ensure clean state
    root.classList.remove("light", "dark")
    // Add the current theme class
    root.classList.add(theme)
    // Save to localStorage so we remember next time
    localStorage.setItem("theme", theme)
  }, [theme, mounted])

  /** Toggle between dark and light mode - the classic switch! */
  const toggleTheme = () => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"))
  }

  /** Set a specific theme - useful if you want buttons for each mode */
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  // Provide the theme and functions to all children
  return (
    <DarkModeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </DarkModeContext.Provider>
  )
}

// ============================================================================
// CUSTOM HOOK
// This is how other components access the dark mode functionality
// ============================================================================

/**
 * useDarkMode Hook
 * 
 * Example usage:
 *   const { theme, toggleTheme } = useDarkMode()
 *   
 *   // Check current theme
 *   if (theme === "dark") { ... }
 *   
 *   // Toggle with a button
 *   <button onClick={toggleTheme}>Switch Theme</button>
 */
export function useDarkMode() {
  const context = useContext(DarkModeContext)
  
  // Make sure we're inside a provider - helpful error message for devs
  if (context === undefined) {
    throw new Error("useDarkMode must be used within a DarkModeProvider")
  }
  
  return context
}
