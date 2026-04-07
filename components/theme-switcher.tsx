"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Palette, Check } from "lucide-react"
import { useDarkMode } from "./dark-mode-provider"

interface Theme {
  id: string
  name: string
  primaryDark: number
  backgroundDark: number
  primaryLight: number
  backgroundLight: number
  preview: string
}

const themes: Theme[] = [
  { id: "orange", name: "TUF Orange", primaryDark: 0xff6b00, backgroundDark: 0x0d0d12, primaryLight: 0xff6b00, backgroundLight: 0xf8f9fa, preview: "bg-orange-500" },
  { id: "cyan", name: "Cyber Cyan", primaryDark: 0x00d4ff, backgroundDark: 0x0a1015, primaryLight: 0x00b4d8, backgroundLight: 0xf0f9ff, preview: "bg-cyan-500" },
  { id: "purple", name: "Royal Purple", primaryDark: 0x8b5cf6, backgroundDark: 0x0d0a15, primaryLight: 0x7c3aed, backgroundLight: 0xfaf5ff, preview: "bg-violet-500" },
  { id: "green", name: "Matrix Green", primaryDark: 0x22c55e, backgroundDark: 0x0a100d, primaryLight: 0x16a34a, backgroundLight: 0xf0fdf4, preview: "bg-green-500" },
  { id: "pink", name: "Neon Pink", primaryDark: 0xec4899, backgroundDark: 0x120a0d, primaryLight: 0xdb2777, backgroundLight: 0xfdf2f8, preview: "bg-pink-500" },
]

interface ThemeSwitcherProps {
  onThemeChange: (primary: number, background: number) => void
  currentTheme: string
}

export function ThemeSwitcher({ onThemeChange, currentTheme }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { theme: darkMode } = useDarkMode()

  const handleThemeSelect = (theme: Theme) => {
    const primary = darkMode === "dark" ? theme.primaryDark : theme.primaryLight
    const background = darkMode === "dark" ? theme.backgroundDark : theme.backgroundLight
    onThemeChange(primary, background)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "p-3 rounded-xl glass border border-border hover:border-primary/50 transition-all",
          "flex items-center gap-2 group"
        )}
        aria-label="Change theme"
      >
        <Palette className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        <span className="text-sm hidden sm:inline text-muted-foreground group-hover:text-foreground">
          Theme
        </span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 glass rounded-xl p-3 min-w-[180px] border border-border shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="text-xs font-medium text-muted-foreground mb-2 px-1">
              Select Theme
            </div>
            <div className="space-y-1">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => handleThemeSelect(theme)}
                  className={cn(
                    "w-full flex items-center gap-3 p-2 rounded-lg transition-all",
                    "hover:bg-muted/50",
                    currentTheme === theme.id && "bg-muted"
                  )}
                >
                  <div className={cn("w-4 h-4 rounded-full", theme.preview)} />
                  <span className="text-sm flex-1 text-left">{theme.name}</span>
                  {currentTheme === theme.id && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
