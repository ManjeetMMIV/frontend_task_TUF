"use client"

import { useEffect, useRef, useState } from "react"

declare global {
  interface Window {
    VANTA: {
      NET: (options: Record<string, unknown>) => {
        destroy: () => void
        setOptions: (options: Record<string, unknown>) => void
      }
    }
    THREE: unknown
  }
}

interface VantaBackgroundProps {
  children: React.ReactNode
  color?: number
  backgroundColor?: number
}

export function VantaBackground({ 
  children, 
  color = 0xff6b00,
  backgroundColor = 0x0d0d12
}: VantaBackgroundProps) {
  const vantaRef = useRef<HTMLDivElement>(null)
  const [vantaEffect, setVantaEffect] = useState<ReturnType<typeof window.VANTA.NET> | null>(null)
  const [scriptsLoaded, setScriptsLoaded] = useState(false)

  useEffect(() => {
    const loadScripts = async () => {
      // Check if scripts already loaded
      if (window.VANTA && window.THREE) {
        setScriptsLoaded(true)
        return
      }

      // Load Three.js
      const threeScript = document.createElement("script")
      threeScript.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"
      threeScript.async = true
      document.head.appendChild(threeScript)

      await new Promise((resolve) => {
        threeScript.onload = resolve
      })

      // Load Vanta.js NET effect
      const vantaScript = document.createElement("script")
      vantaScript.src = "https://cdnjs.cloudflare.com/ajax/libs/vanta/0.5.24/vanta.net.min.js"
      vantaScript.async = true
      document.head.appendChild(vantaScript)

      await new Promise((resolve) => {
        vantaScript.onload = resolve
      })

      setScriptsLoaded(true)
    }

    loadScripts()
  }, [])

  useEffect(() => {
    if (!scriptsLoaded || !vantaRef.current || vantaEffect) return

    try {
      const effect = window.VANTA.NET({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: color,
        backgroundColor: backgroundColor,
        points: 8.0,
        maxDistance: 20.0,
        spacing: 18.0,
        showDots: true,
      })
      setVantaEffect(effect)
    } catch (e) {
      console.error("Vanta effect error:", e)
    }

    return () => {
      if (vantaEffect) {
        vantaEffect.destroy()
      }
    }
  }, [scriptsLoaded, vantaEffect, color, backgroundColor])

  // Update colors when props change
  useEffect(() => {
    if (vantaEffect) {
      vantaEffect.setOptions({ color, backgroundColor })
    }
  }, [color, backgroundColor, vantaEffect])

  return (
    <div ref={vantaRef} className="fixed inset-0 -z-10 transition-opacity duration-500">
      {/* Gradient overlay that adapts to light/dark mode */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background transition-colors duration-500" />
      {/* Additional overlay for light mode to soften the 3D effect */}
      <div className="absolute inset-0 bg-background/30 light:bg-background/60 transition-colors duration-500" />
      {children}
    </div>
  )
}
