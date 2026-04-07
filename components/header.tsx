"use client"

import { cn } from "@/lib/utils"
import { ThemeSwitcher } from "./theme-switcher"
import { DarkModeToggle } from "./dark-mode-toggle"
import { Code2, Home, LayoutDashboard, CreditCard, ChevronRight, Terminal } from "lucide-react"

interface HeaderProps {
  onThemeChange: (primary: number, background: number) => void
  currentTheme: string
}

export function Header({ onThemeChange, currentTheme }: HeaderProps) {
  return (
    <header className="glass fixed top-0 left-0 right-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 items-center h-16">
          {/* Left Column: Logo */}
          <div className="flex items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center relative overflow-hidden">
                <Terminal className="w-5 h-5 text-primary-foreground z-10" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </div>
              <span className="font-bold text-lg whitespace-nowrap">
                take<span className="text-primary">U</span>forward
              </span>
            </div>
          </div>

          {/* Middle Column: Navigation (Perfectly centered) */}
          <nav className="hidden md:flex items-center justify-center gap-1">
            <NavLink icon={Home} label="Home" active />
            <NavLink icon={LayoutDashboard} label="Plus Dashboard" />
            <NavLink icon={CreditCard} label="Pricing" />
          </nav>

          {/* Right Column: Actions */}
          <div className="flex items-center justify-end gap-2">
            <DarkModeToggle />
            
            <ThemeSwitcher 
              onThemeChange={onThemeChange} 
              currentTheme={currentTheme} 
            />
            
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all flex items-center gap-1 group whitespace-nowrap">
              <span className="hidden sm:inline">Get Started</span>
              <span className="sm:hidden">Start</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

interface NavLinkProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  active?: boolean
}

function NavLink({ icon: Icon, label, active }: NavLinkProps) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all",
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      )}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  )
}
