"use client"

/**
 * CodeAnimation Component
 * 
 * This creates a subtle, atmospheric background with floating code snippets
 * and Matrix-style falling characters. It reinforces the "coding" theme
 * without being distracting.
 * 
 * Elements:
 * 1. Floating Code Snippets - Real DSA/algorithm code that drifts across the screen
 * 2. Matrix Rain - Falling characters (mix of binary and katakana for that hacker vibe)
 * 3. Glowing Orbs - Soft, pulsing ambient lights
 * 4. Grid Overlay - Subtle tech pattern
 * 
 * Performance notes:
 * - All animations use CSS transforms (GPU accelerated)
 * - Elements are positioned with pointer-events: none (can't be clicked)
 * - Opacity is kept low so it doesn't distract from actual content
 */

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

// ============================================================================
// CONSTANTS - The content that floats around
// ============================================================================

/**
 * Real code snippets from common DSA problems
 * These should look familiar to anyone preparing for coding interviews!
 */
const codeSnippets = [
  "const dp = new Array(n).fill(0);",           // Dynamic programming setup
  "function binarySearch(arr, target)",          // Classic algorithm
  "while (left <= right)",                       // Binary search condition
  "node.next = prev;",                           // Linked list reversal
  "if (map.has(sum - k))",                       // Two sum variant
  "return Math.max(left, right);",               // Tree depth
  "queue.push([node, level]);",                  // BFS pattern
  "visited.add(key);",                           // Graph traversal
  "dfs(root.left, depth + 1);",                  // DFS recursion
  "memo[i][j] = result;",                        // Memoization
  "for (let i = 0; i < n; i++)",                 // Classic loop
  "return head.next;",                           // Linked list return
  "stack.pop();",                                // Stack operation
  "result += count;",                            // Accumulator
  "slow = slow.next;",                           // Slow pointer
  "fast = fast.next.next;",                      // Fast pointer (Floyd's algorithm)
]

/**
 * Characters for the Matrix-style rain effect
 * Mix of binary (0, 1) and Japanese katakana for that authentic Matrix feel
 * Fun fact: The Matrix actually used Japanese characters in their green rain!
 */
const matrixChars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン"

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** A floating code snippet with position and animation properties */
interface FloatingCode {
  id: number
  text: string      // The actual code
  x: number         // Horizontal position (0-100%)
  y: number         // Vertical position (0-100%)
  speed: number     // How fast it moves
  opacity: number   // How visible it is
  scale: number     // Size multiplier
  rotation: number  // Slight tilt for natural feel
}

/** A column of falling Matrix-style characters */
interface MatrixDrop {
  id: number
  x: number         // Horizontal position
  chars: string[]   // The characters in this drop
  speed: number     // Fall speed
  opacity: number   // Visibility
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function CodeAnimation() {
  const [floatingCodes, setFloatingCodes] = useState<FloatingCode[]>([])
  const [matrixDrops, setMatrixDrops] = useState<MatrixDrop[]>([])
  const [mounted, setMounted] = useState(false)

  /**
   * Initialize all the floating elements on mount
   * We use deterministic positions based on index to avoid hydration issues
   */
  useEffect(() => {
    setMounted(true)
    
    // Create 8 floating code snippets spread across the screen
    const initialCodes: FloatingCode[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      text: codeSnippets[i % codeSnippets.length],
      // Spread them out horizontally
      x: (i * 12.5) % 100,
      // Stagger vertically
      y: (i * 15 + 10) % 100,
      // Vary speeds slightly for natural movement
      speed: 0.02 + (i % 3) * 0.01,
      // Keep them subtle
      opacity: 0.15 + (i % 3) * 0.05,
      scale: 0.8 + (i % 3) * 0.1,
      // Slight rotation adds life
      rotation: -5 + (i % 3) * 5,
    }))
    setFloatingCodes(initialCodes)

    // Create 12 Matrix-style drops across the screen
    const initialDrops: MatrixDrop[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: (i * 8.3) % 100, // Spread across screen width
      // Each drop has 5-8 random characters
      chars: Array.from({ length: 5 + (i % 4) }, () =>
        matrixChars[Math.floor(Math.random() * matrixChars.length)]
      ),
      // Vary fall speeds
      speed: 0.3 + (i % 3) * 0.2,
      // Keep very subtle
      opacity: 0.1 + (i % 4) * 0.05,
    }))
    setMatrixDrops(initialDrops)
  }, [])

  /**
   * Animate the floating code snippets
   * They slowly drift downward and loop back to the top
   */
  useEffect(() => {
    if (!mounted) return

    const interval = setInterval(() => {
      setFloatingCodes((prev) =>
        prev.map((code) => ({
          ...code,
          // Move down and wrap around when hitting bottom
          y: (code.y + code.speed) % 100,
        }))
      )
    }, 50) // 20fps is enough for subtle background animation

    return () => clearInterval(interval)
  }, [mounted])

  // Don't render anything during SSR to avoid hydration mismatch
  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* ============== FLOATING CODE SNIPPETS ============== */}
      {/* Real code that drifts across the screen */}
      {floatingCodes.map((code) => (
        <div
          key={code.id}
          className={cn(
            "absolute font-mono text-xs whitespace-nowrap transition-all duration-1000",
            "text-primary/30 blur-[0.3px]" // Slight blur makes it feel like it's in the background
          )}
          style={{
            left: `${code.x}%`,
            top: `${code.y}%`,
            opacity: code.opacity,
            transform: `scale(${code.scale}) rotate(${code.rotation}deg)`,
          }}
        >
          {code.text}
        </div>
      ))}

      {/* ============== MATRIX RAIN ============== */}
      {/* Those iconic falling characters from The Matrix */}
      {matrixDrops.map((drop) => (
        <div
          key={drop.id}
          className="absolute flex flex-col gap-0.5 font-mono text-[10px]"
          style={{
            left: `${drop.x}%`,
            top: 0,
            opacity: drop.opacity,
            // CSS animation handles the falling - more performant than JS
            animation: `matrixFall ${15 / drop.speed}s linear infinite`,
          }}
        >
          {drop.chars.map((char, i) => (
            <span
              key={i}
              className={cn(
                "text-primary/40",
                // First character in each drop is brighter (like the movies!)
                i === 0 && "text-primary/60 font-bold"
              )}
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {char}
            </span>
          ))}
        </div>
      ))}

      {/* ============== GLOWING ORBS ============== */}
      {/* Soft ambient lights that pulse gently */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-chart-2/5 rounded-full blur-3xl animate-pulse delay-500" />

      {/* ============== GRID OVERLAY ============== */}
      {/* Subtle tech/futuristic grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* CSS for the Matrix fall animation */}
      <style jsx>{`
        @keyframes matrixFall {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100vh);
          }
        }
      `}</style>
    </div>
  )
}
