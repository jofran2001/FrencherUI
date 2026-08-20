import * as React from "react"
import { cn } from "../lib/utils"

export interface SpotlightCardProps extends React.ComponentPropsWithoutRef<"div"> {
  spotlightColor?: string // RGB value string (e.g. "0, 240, 255" or "139, 92, 246")
  borderGlow?: boolean
  showCorners?: boolean
}

export const SpotlightCard = React.forwardRef<HTMLDivElement, SpotlightCardProps>(
  (
    {
      className,
      spotlightColor = "0, 240, 255",
      borderGlow = true,
      showCorners = true,
      children,
      ...props
    },
    ref
  ) => {
    const cardRef = React.useRef<HTMLDivElement | null>(null)
    const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 })
    const [isHovered, setIsHovered] = React.useState(false)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    React.useImperativeHandle(ref, () => cardRef.current!)

    return (
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "relative overflow-hidden rounded-md border border-border-subtle bg-surface-panel transition-all duration-300",
          borderGlow && "hover:border-border-highlight/50",
          className
        )}
        {...props}
      >
        {/* Spotlight Radial Background Glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(${spotlightColor}, 0.12), transparent 85%)`,
          }}
        />

        {/* Dynamic Corner Highlight Ring */}
        {borderGlow && (
          <div
            className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 opacity-0"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(120px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(${spotlightColor}, 0.22), transparent 70%)`,
            }}
          />
        )}

        {/* HUD dot grid overlay */}
        <div className="absolute inset-0 pointer-events-none z-0 dot-grid-dense opacity-20" />
        
        {/* Futuristic tech brackets */}
        {showCorners && <div className="absolute inset-0 pointer-events-none z-10 tech-corners" />}

        {/* Main Content Area */}
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </div>
    )
  }
)

SpotlightCard.displayName = "SpotlightCard"
