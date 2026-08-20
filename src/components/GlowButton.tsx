import * as React from "react"
import { cn } from "../lib/utils"
import { Loader2 } from "lucide-react"

export interface GlowButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "outline" | "ghost" | "shimmer"
  glowColor?: "cyan" | "violet" | "emerald" | "amber"
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const GlowButton = React.forwardRef<HTMLButtonElement, GlowButtonProps>(
  (
    {
      className,
      variant = "primary",
      glowColor = "cyan",
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const glowClasses = {
      cyan: {
        bg: "bg-accent-cyan text-canvas font-bold hover:bg-white hover:text-canvas",
        border: "border-accent-cyan/40 hover:border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10",
        text: "text-accent-cyan hover:bg-accent-cyan/10",
        shadow: "shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.65)]",
        shimmerBg: "from-accent-cyan/0 via-accent-cyan to-accent-cyan/0",
      },
      violet: {
        bg: "bg-accent-violet text-white font-bold hover:bg-violet-400",
        border: "border-accent-violet/40 hover:border-accent-violet text-accent-violet hover:bg-accent-violet/10",
        text: "text-accent-violet hover:bg-accent-violet/10",
        shadow: "shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.65)]",
        shimmerBg: "from-accent-violet/0 via-accent-violet to-accent-violet/0",
      },
      emerald: {
        bg: "bg-accent-emerald text-canvas font-bold hover:bg-emerald-400",
        border: "border-accent-emerald/40 hover:border-accent-emerald text-accent-emerald hover:bg-accent-emerald/10",
        text: "text-accent-emerald hover:bg-accent-emerald/10",
        shadow: "shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.65)]",
        shimmerBg: "from-accent-emerald/0 via-accent-emerald to-accent-emerald/0",
      },
      amber: {
        bg: "bg-accent-amber text-canvas font-bold hover:bg-amber-400",
        border: "border-accent-amber/40 hover:border-accent-amber text-accent-amber hover:bg-accent-amber/10",
        text: "text-accent-amber hover:bg-accent-amber/10",
        shadow: "shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.65)]",
        shimmerBg: "from-accent-amber/0 via-accent-amber to-accent-amber/0",
      },
    }

    const currentGlow = glowClasses[glowColor]

    const baseStyles = 
      "relative inline-flex items-center justify-center font-mono font-medium tracking-wider uppercase " +
      "transition-all duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-40 " +
      "select-none overflow-hidden rounded-md px-5 py-2.5 text-sm"

    let variantStyles = ""

    if (variant === "primary") {
      variantStyles = cn(
        currentGlow.bg,
        currentGlow.shadow,
        "border border-transparent hover:scale-[1.02] active:scale-[0.98]"
      )
    } else if (variant === "outline") {
      variantStyles = cn(
        "bg-transparent border",
        currentGlow.border,
        "hover:shadow-[0_0_12px_rgba(255,255,255,0.03)]"
      )
    } else if (variant === "ghost") {
      variantStyles = cn(
        "bg-transparent border border-transparent",
        currentGlow.text
      )
    } else if (variant === "shimmer") {
      variantStyles = cn(
        "bg-surface-panel text-slate-300 border border-border-subtle hover:text-white"
      )
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(baseStyles, variantStyles, className)}
        {...props}
      >
        {/* Shimmer Border Animation */}
        {variant === "shimmer" && !disabled && !loading && (
          <>
            <span className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden rounded-md">
              <span
                className={cn(
                  "absolute top-1/2 left-1/2 w-[250%] h-[250%] bg-gradient-to-r -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-65",
                  currentGlow.shimmerBg
                )}
              />
            </span>
            <span className="absolute inset-[1px] bg-surface-panel rounded-[5px] z-0 transition-colors duration-300 hover:bg-surface-elevated" />
          </>
        )}

        {/* Content Wrapper */}
        <span className="relative z-10 flex items-center gap-2">
          {loading && <Loader2 className="h-4 w-4 animate-spin text-current" />}
          {!loading && leftIcon && <span className="flex items-center">{leftIcon}</span>}
          {children}
          {!loading && rightIcon && <span className="flex items-center">{rightIcon}</span>}
        </span>
      </button>
    )
  }
)

GlowButton.displayName = "GlowButton"
