import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "../lib/utils"

export interface GlassDockProps extends React.ComponentPropsWithoutRef<"nav"> {
  children?: React.ReactNode
}

export const GlassDock = React.forwardRef<HTMLElement, GlassDockProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "glass-panel flex items-center gap-1 p-1.5 rounded-lg shadow-2xl relative select-none",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 pointer-events-none z-0 tech-corners rounded-lg opacity-40" />
        <div className="relative z-10 flex items-center w-full gap-1">
          {children}
        </div>
      </nav>
    )
  }
)

GlassDock.displayName = "GlassDock"

export interface GlassDockItemProps extends React.ComponentPropsWithoutRef<"button"> {
  active?: boolean
  layoutId?: string
  icon?: React.ReactNode
}

export const GlassDockItem = React.forwardRef<HTMLButtonElement, GlassDockItemProps>(
  ({ className, active = false, layoutId = "hud-active-pill", icon, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative flex items-center justify-center gap-2 px-4 py-2.5 rounded-md font-mono text-xs uppercase tracking-widest transition-colors duration-300 outline-none focus-visible:ring-1 focus-visible:ring-accent-cyan/50",
          active ? "text-accent-cyan font-bold" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]",
          className
        )}
        {...props}
      >
        {/* Framer motion active indicator */}
        {active && (
          <motion.div
            layoutId={layoutId}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="absolute inset-0 rounded-md bg-accent-cyan/[0.04] border border-accent-cyan/30 shadow-[0_0_12px_rgba(0,240,255,0.12)] z-0"
          />
        )}
        
        {/* Child items wrapper */}
        <span className="relative z-10 flex items-center gap-2">
          {icon && <span className="inline-flex shrink-0">{icon}</span>}
          {children && <span>{children}</span>}
        </span>
      </button>
    )
  }
)

GlassDockItem.displayName = "GlassDockItem"
