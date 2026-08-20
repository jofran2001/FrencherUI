import * as React from "react"
import { cn } from "../lib/utils"

export interface TerminalChipProps extends React.ComponentPropsWithoutRef<"div"> {
  status?: "active" | "idle" | "error" | "loading"
  label?: string
  sysCode?: string
}

export const TerminalChip = React.forwardRef<HTMLDivElement, TerminalChipProps>(
  ({ className, status = "active", label, sysCode = "SYS::ACTIVE", children, ...props }, ref) => {
    const statusMap = {
      active: {
        color: "text-accent-emerald border-accent-emerald/20 bg-accent-emerald/5",
        ping: "bg-accent-emerald",
        text: "ONLINE",
      },
      idle: {
        color: "text-accent-violet border-accent-violet/20 bg-accent-violet/5",
        ping: "bg-accent-violet",
        text: "STANDBY",
      },
      error: {
        color: "text-accent-amber border-accent-amber/20 bg-accent-amber/5",
        ping: "bg-accent-amber",
        text: "WARNING",
      },
      loading: {
        color: "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5",
        ping: "bg-accent-cyan",
        text: "SYNCING",
      },
    }

    const currentStatus = statusMap[status]

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2.5 px-3 py-1 border rounded-sm font-mono text-[11px] tracking-wider uppercase select-none transition-all duration-300",
          currentStatus.color,
          className
        )}
        {...props}
      >
        {/* Pulsing indicator light */}
        <span className="relative flex h-2 w-2 items-center justify-center">
          {status === "loading" ? (
            <span className="h-1.5 w-1.5 animate-spin rounded-full border border-accent-cyan border-t-transparent" />
          ) : (
            <>
              <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", currentStatus.ping)} />
              <span className={cn("relative inline-flex rounded-full h-1.5 w-1.5", currentStatus.ping)} />
            </>
          )}
        </span>

        {/* SysCode system code indicator */}
        {sysCode && (
          <span className="text-[9px] font-semibold text-slate-400 border-r border-white/10 pr-2 select-none">
            {sysCode}
          </span>
        )}

        {/* Badge Label */}
        <span className="font-semibold tracking-widest text-slate-100">
          {children || label || currentStatus.text}
        </span>
      </div>
    )
  }
)

TerminalChip.displayName = "TerminalChip"
