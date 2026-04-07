"use client"

import { cn } from "@/lib/utils"
import { Sparkles, Users, Trophy, Zap, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-40 pb-16 px-4 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass border border-primary/20 mb-10 animate-in fade-in zoom-in duration-1000 shadow-lg shadow-primary/5">
            <div className="relative">
              <Users className="w-4 h-4 text-primary" />
              <div className="absolute -inset-1 bg-primary/20 blur-sm rounded-full animate-ping" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest">
              Join <span className="text-primary tabular-nums">15,06,790+</span> Future Engineers
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-8xl font-black leading-[0.95] mb-10 tracking-[1.5] animate-in fade-in slide-in-from-top-12 duration-1000 delay-150">
            TRACK YOUR <br />
            <span className="gradient-text drop-shadow-[0_0_30px_rgba(var(--primary),0.3)]">CODING JOURNEY</span> <br />
            WITH <span className="italic font-serif font-light text-foreground/40">PRECISION</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground/70 mb-12 max-w-2xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-top-8 duration-1000 delay-300">
            Elevate your preparation with state-of-the-art task tracking, 
            premium streak gamification, and world-class visualizations.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            <button className="relative group/cta px-10 py-5 rounded-2xl bg-foreground text-background font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-2xl shadow-foreground/10 flex items-center gap-3 overflow-hidden">
              <Zap className="w-4 h-4 fill-current" />
              <span>Start Tracking Free</span>
              <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover/cta:translate-x-0 transition-transform duration-500" />
            </button>
            <button className="px-10 py-5 rounded-2xl glass border border-primary/30 text-primary font-black uppercase tracking-widest text-xs hover:bg-primary/10 hover:scale-105 transition-all flex items-center gap-3 shadow-xl shadow-primary/5">
              <Trophy className="w-4 h-4" />
              <span>Explore Plus</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in zoom-in duration-1000 delay-700">
            <FeaturePill icon={Sparkles} text="Personalized Reminders" />
            <FeaturePill icon={Trophy} text="Streak Tracking" />
            <FeaturePill icon={Users} text="Community Leaderboards" />
            <FeaturePill icon={Zap} text="Interactive Dashboard" />
          </div>
        </div>
      </div>
    </section>
  )
}

interface FeaturePillProps {
  icon: React.ComponentType<{ className?: string }>
  text: string
}

function FeaturePill({ icon: Icon, text }: FeaturePillProps) {
  return (
    <div className={cn(
      "px-4 py-3 rounded-xl glass border border-border",
      "flex items-center justify-center gap-2",
      "hover:border-primary/50 transition-all cursor-default group"
    )}>
      <Icon className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
      <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
        {text}
      </span>
    </div>
  )
}
