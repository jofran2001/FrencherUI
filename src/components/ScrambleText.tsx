import * as React from "react"
import { cn } from "../lib/utils"

export interface ScrambleTextProps extends React.ComponentPropsWithoutRef<"span"> {
  text: string
  scrambleOn?: "mount" | "hover" | "both"
  duration?: number // total duration of scramble effect in ms
  speed?: number // ms interval between character updates
  glyphs?: string
}

const DEFAULT_GLYPHS = "01XZ$#!@%^&*()_+?><{}[]|ABCDEFGHIJKLMNOPQRSTUVWXYZ"

export const ScrambleText = React.forwardRef<HTMLSpanElement, ScrambleTextProps>(
  (
    {
      className,
      text,
      scrambleOn = "both",
      duration = 850,
      speed = 35,
      glyphs = DEFAULT_GLYPHS,
      ...props
    },
    ref
  ) => {
    const [displayedText, setDisplayedText] = React.useState(text)
    const intervalRef = React.useRef<any>(null)
    const isScrambling = React.useRef(false)

    const triggerScramble = React.useCallback(() => {
      if (isScrambling.current) return
      isScrambling.current = true

      let iteration = 0
      // Calculate how much we progress in each tick to meet the duration
      const totalTicks = duration / speed
      const progressPerTick = text.length / totalTicks

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }

      intervalRef.current = setInterval(() => {
        setDisplayedText(() => {
          return text
            .split("")
            .map((char, index) => {
              if (char === " ") return " "
              
              // If the current index has been decoded based on progress
              if (index < Math.floor(iteration)) {
                return text[index]
              }
              
              // Otherwise, render a random glyph
              return glyphs[Math.floor(Math.random() * glyphs.length)]
            })
            .join("")
        })

        iteration += progressPerTick

        if (iteration >= text.length) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
          }
          setDisplayedText(text)
          isScrambling.current = false
        }
      }, speed)
    }, [text, duration, speed, glyphs])

    React.useEffect(() => {
      if (scrambleOn === "mount" || scrambleOn === "both") {
        triggerScramble()
      }
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }
    }, [text, scrambleOn, triggerScramble])

    const handleMouseEnter = () => {
      if (scrambleOn === "hover" || scrambleOn === "both") {
        triggerScramble()
      }
    }

    return (
      <span
        ref={ref}
        onMouseEnter={handleMouseEnter}
        className={cn("font-mono tracking-wide inline-block cursor-default select-none", className)}
        {...props}
      >
        {displayedText}
      </span>
    )
  }
)

ScrambleText.displayName = "ScrambleText"
