"use client"

/**
 * TakeUforward Calendar - Main Dashboard
 * 
 * Central hub for tracking coding progress and streaks.
 * Features: 3D backgrounds, multi-theme support, streak gamification.
 */

import { useState, useMemo } from "react"
import { VantaBackground } from "@/components/vanta-background"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { InteractiveCalendar } from "@/components/interactive-calendar"
import { StreakCounter } from "@/components/streak-counter"
import { MiniLeaderboard } from "@/components/mini-leaderboard"
import { CodeAnimation } from "@/components/code-animation"
import { useDarkMode } from "@/components/dark-mode-provider"
import { Code, Brain, Book, Users, Sparkles, ArrowRight, Zap, Trophy, Target } from "lucide-react"

// ============================================================================
// THEME CONFIGURATION
// These are the color values for our 3D Vanta.js background
// Each theme has both dark and light mode variants
// ============================================================================

/**
 * Dark mode theme colors
 * These use darker backgrounds with vibrant accent colors
 * The hex values are what Vanta.js expects (not CSS colors)
 */
const themesForDark = {
  orange: { primary: 0xff6b00, background: 0x0d0d12 }, // TUF's signature orange
  cyan: { primary: 0x00d4ff, background: 0x0a1015 },   // Cyber/Tech vibe
  purple: { primary: 0x8b5cf6, background: 0x0d0a15 }, // Royal and elegant
  green: { primary: 0x22c55e, background: 0x0a100d },  // Matrix style
  pink: { primary: 0xec4899, background: 0x120a0d },   // Neon nights
}

/**
 * Light mode theme colors
 * These use lighter backgrounds with slightly muted accent colors
 * to be easier on the eyes during daytime
 */
const themesForLight = {
  orange: { primary: 0xff6b00, background: 0xf8f9fa },
  cyan: { primary: 0x00b4d8, background: 0xf0f9ff },
  purple: { primary: 0x7c3aed, background: 0xfaf5ff },
  green: { primary: 0x16a34a, background: 0xf0fdf4 },
  pink: { primary: 0xdb2777, background: 0xfdf2f8 },
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function CalendarPage() {
  // Get the current dark/light mode from our context
  const { theme } = useDarkMode()
  
  // Track which color theme is selected (orange by default - TUF's brand color)
  const [currentTheme, setCurrentTheme] = useState("orange")
  
  // Pick the right theme set based on dark/light mode
  const themes = theme === "dark" ? themesForDark : themesForLight
  
  // Track the actual Vanta.js colors (these get passed to the 3D background)
  const [vantaColors, setVantaColors] = useState(themes.orange)
  
  /**
   * Update the 3D background colors when the user switches themes
   * This handles both color theme changes AND dark/light mode switches
   */
  useMemo(() => {
    const newThemes = theme === "dark" ? themesForDark : themesForLight
    setVantaColors(newThemes[currentTheme as keyof typeof newThemes] || newThemes.orange)
  }, [theme, currentTheme])

  /**
   * Handle when user picks a new color theme from the theme switcher
   * Updates both the Vanta background and our state
   */
  const handleThemeChange = (primary: number, background: number) => {
    setVantaColors({ primary, background })
    // Figure out which theme this corresponds to
    const themeId = Object.entries(themes).find(
      ([, colors]) => colors.primary === primary
    )?.[0]
    if (themeId) setCurrentTheme(themeId)
  }

  /**
   * Mock data for user stats 
   */
  const streakData = useMemo(() => ({
    currentStreak: 42,      // Days in a row (Hitchhiker's reference anyone?)
    longestStreak: 42,      // Personal best
    totalCompleted: 156,    // Total tasks done this month
    monthlyGoal: 200,       // What we're aiming for
  }), [])

  // =========================================================================
  // RENDER
  // =========================================================================

  return (
    <div className="min-h-screen relative">
      {/* 
        3D ANIMATED BACKGROUND
        Uses Vanta.js to create that cool network/web effect
        The colors change based on the selected theme
      */}
      <VantaBackground
        color={vantaColors.primary}
        backgroundColor={vantaColors.background}
      >
        <div />
      </VantaBackground>
      
      {/* 
        FLOATING CODE ANIMATION
        Shows code snippets and matrix-style characters floating around
        Adds to the "coding" atmosphere without being distracting
      */}
      <CodeAnimation />

      {/* 
        HEADER / NAVIGATION
        Contains the logo, nav links, theme switcher, and dark mode toggle
      */}
      <Header onThemeChange={handleThemeChange} currentTheme={currentTheme} />

      {/* MAIN CONTENT */}
      <main className="relative z-10">
        {/* 
          HERO SECTION
          The big welcome message at the top
        */}
        <HeroSection />

        {/* 
          STATS SECTION
          Shows current streak, best streak, tasks completed, and monthly goal
          These gamification elements keep users motivated!
        */}
        <section className="container mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <StreakCounter {...streakData} />
        </section>

        {/* 
          ============================================================
          CALENDAR SECTION - The star of the show!
          ============================================================
        */}
        <section className="container mx-auto px-4 py-8 relative">
          {/* Section Header with title and quick action buttons */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              {/* Live tracking indicator - makes it feel dynamic */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1 text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  LIVE TRACKING
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-2">
                Your <span className="gradient-text">Coding Calendar</span>
              </h2>
              <p className="text-muted-foreground/80 font-medium max-w-lg">
                Track daily progress, build legendary streaks, and stay consistent with the community.
              </p>
            </div>
            
            {/* Quick action buttons */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">Quick Add</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Set Goals</span>
              </div>
            </div>
          </div>
          
          {/* Two-column layout: Calendar on left, Leaderboard on right */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Calendar Column (takes up 2/3 of the space) */}
            <div className="lg:col-span-2 relative">
              {/* Decorative gradient blur behind the calendar */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-transparent to-chart-2/10 rounded-3xl blur-2xl -z-10" />
              
              {/* 
                Fun code snippets floating near the calendar
                These add personality and remind users what this is all about
              */}
              <div className="absolute -left-4 top-1/4 hidden xl:block">
                <div className="text-[10px] font-mono text-muted-foreground/40 rotate-[-5deg] animate-float">
                  {"if (streak >= 7) {"}
                </div>
              </div>
              <div className="absolute -right-4 top-1/3 hidden xl:block">
                <div className="text-[10px] font-mono text-muted-foreground/40 rotate-[5deg] animate-float delay-500">
                  {"  return 'On Fire!';"}
                </div>
              </div>
              
              {/* THE ACTUAL CALENDAR */}
              <InteractiveCalendar />
              
              {/* Stats bar below the calendar for extra motivation */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="glass rounded-xl p-3 text-center group hover:border-primary/50 transition-colors">
                  <div className="text-2xl font-bold gradient-text">156</div>
                  <div className="text-xs text-muted-foreground">Problems Solved</div>
                </div>
                <div className="glass rounded-xl p-3 text-center group hover:border-primary/50 transition-colors">
                  <div className="text-2xl font-bold text-green-500">87%</div>
                  <div className="text-xs text-muted-foreground">Completion Rate</div>
                </div>
                <div className="glass rounded-xl p-3 text-center group hover:border-primary/50 transition-colors">
                  <div className="text-2xl font-bold text-yellow-500">12</div>
                  <div className="text-xs text-muted-foreground">Badges Earned</div>
                </div>
              </div>
            </div>

            {/* Sidebar Column (1/3 of the space) */}
            <div className="lg:col-span-1 space-y-4">
              {/* Leaderboard - compete with friends! */}
              <MiniLeaderboard />
              
              {/* Daily Challenge Card - transformed into a 'Quest' card */}
              <div className="glass rounded-2xl p-6 border-primary/20 relative overflow-hidden group shadow-xl">
                {/* Dynamic animated border glow */}
                <div className="absolute -inset-[100%] animate-[spin_10s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,var(--color-primary)_360deg)] opacity-20" />
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-500">
                        <Trophy className="w-5 h-5 shadow-[0_0_10px_rgba(234,179,8,0.3)]" />
                      </div>
                      <span className="font-black text-sm uppercase tracking-widest">Active Quest</span>
                    </div>
                    <div className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-bold border border-primary/30">
                      DAILY
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">Minimum Path Sum</h4>
                  <p className="text-xs text-muted-foreground mb-4 font-medium leading-relaxed">
                    Solve today's featured Dynamic Programming challenge to earn double XP and a unique badge.
                  </p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[8px] font-bold">
                            {String.fromCharCode(64 + i)}
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] text-muted-foreground font-bold">+1.2k joined</span>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-black uppercase tracking-tighter hover:scale-105 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                      Join <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 
          ============================================================
          FEATURES SECTION
          Showcases what the platform offers
          ============================================================
        */}
        <section className="container mx-auto px-4 py-24 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
              Master <span className="gradient-text">DSA, System Design</span> <br className="hidden md:block" /> and <span className="gradient-text">Core CS</span>
            </h2>
            <p className="text-muted-foreground/80 max-w-2xl mx-auto text-lg font-medium">
              Build a rock-solid foundation with 1000+ DSA problems, 100+ system design 
              challenges, and complete coverage of DBMS, OS, and CN.
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={Code}
              title="DSA Mastery"
              description="Curated sheets with 450+ problems designed for optimal learning"
              color="text-green-500"
              bgColor="bg-green-500/10"
            />
            <FeatureCard
              icon={Brain}
              title="System Design"
              description="100+ real-world system design challenges from top companies"
              color="text-blue-500"
              bgColor="bg-blue-500/10"
            />
            <FeatureCard
              icon={Book}
              title="Core CS"
              description="Complete OS, DBMS, and CN coverage for interview success"
              color="text-purple-500"
              bgColor="bg-purple-500/10"
            />
            <FeatureCard
              icon={Users}
              title="Community"
              description="Join 1.2M+ coders worldwide in your preparation journey"
              color="text-primary"
              bgColor="bg-primary/10"
            />
          </div>
        </section>

        {/* 
          ============================================================
          CALL TO ACTION SECTION
          The final push to get users to sign up
          ============================================================
        */}
        <section className="container mx-auto px-4 py-16 pb-24">
          <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Gradient background for visual interest */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-primary">Special Offer</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  Start Your Journey Today
                </h3>
                <p className="text-muted-foreground max-w-md">
                  Join thousands of successful engineers who cracked their dream company interviews 
                  with consistent practice.
                </p>
              </div>
              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 whitespace-nowrap">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 rounded-xl border border-border text-foreground font-semibold hover:bg-muted/50 transition-all whitespace-nowrap">
                  View Pricing
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 
        ============================================================
        FOOTER
        Keep it simple and clean
        ============================================================
      */}
      <footer className="relative z-10 border-t border-border/50 glass">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <Code className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">
                take<span className="text-primary">U</span>forward
              </span>
            </div>
            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © 2026 TakeUforward. Built with passion for developers.
            </p>
            {/* Links */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ============================================================================
// FEATURE CARD COMPONENT
// Used in the features section to show what the platform offers
// ============================================================================

interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  color: string
  bgColor: string
}

function FeatureCard({ icon: Icon, title, description, color, bgColor }: FeatureCardProps) {
  return (
    <div className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-500 group cursor-pointer border border-white/5 shadow-xl hover:shadow-primary/10 flex flex-col items-center text-center relative overflow-hidden">
      {/* Background glow on hover */}
      <div className={`absolute -inset-24 ${bgColor} blur-[60px] opacity-0 group-hover:opacity-40 transition-opacity duration-1000`} />
      
      {/* Icon with colored background */}
      <div className={`w-16 h-16 rounded-2xl ${bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative group-hover:rotate-6`}>
        <Icon className={`w-8 h-8 ${color} filter transition-all group-hover:drop-shadow-[0_0_8px_currentColor]`} />
      </div>
      <h3 className="font-extrabold text-xl mb-3 relative tracking-tight">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed relative font-medium">{description}</p>
      
      {/* Subtle bottom line */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 ${bgColor} transition-all duration-500 group-hover:w-1/2 rounded-t-full`} />
    </div>
  )
}
