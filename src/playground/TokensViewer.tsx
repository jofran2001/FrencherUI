import { SpotlightCard } from "../components/SpotlightCard"
import { ScrambleText } from "../components/ScrambleText"

export function TokensViewer() {
  const colors = {
    backgrounds: [
      { name: "canvas", hex: "#030712", tailwind: "bg-canvas", desc: "Abyssal main background canvas" },
      { name: "surface-panel", hex: "#0B1120", tailwind: "bg-surface-panel", desc: "Default containers and card surfaces" },
      { name: "surface-elevated", hex: "#111C35", tailwind: "bg-surface-elevated", desc: "Modals, active hover tabs, overlay boxes" },
      { name: "surface-glass", hex: "rgba(11, 17, 32, 0.65)", tailwind: "bg-surface-glass backdrop-blur-md", desc: "Glassmorphism navigation and docks" },
    ],
    borders: [
      { name: "border-subtle", hex: "rgba(255, 255, 255, 0.08)", tailwind: "border border-border-subtle", desc: "Default thin HUD bounding line" },
      { name: "border-highlight", hex: "rgba(0, 240, 255, 0.35)", tailwind: "border border-border-highlight", desc: "Highlighted neon edge status indicator" },
    ],
    accents: [
      { name: "accent-cyan", hex: "#00F0FF", tailwind: "bg-accent-cyan text-canvas", desc: "Primary interactive action, scans, loading logs" },
      { name: "accent-violet", hex: "#8B5CF6", tailwind: "bg-accent-violet text-white", desc: "Secondary decorative highlights, secondary tags" },
      { name: "accent-emerald", hex: "#10B981", tailwind: "bg-accent-emerald text-canvas", desc: "System active, online signals, syncing complete" },
      { name: "accent-amber", hex: "#F59E0B", tailwind: "bg-accent-amber text-canvas", desc: "System threat alerts, warnings, failures" },
    ],
  }

  const typography = [
    { name: "Sans-Serif Font", family: "Space Grotesk / Inter", sample: "THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG 0123456789", cls: "font-sans" },
    { name: "Monospace Font", family: "JetBrains Mono / Geist Mono", sample: "const sys = { status: 'ONLINE', nodes: 8 }; // execute run()", cls: "font-mono" },
  ]

  const radii = [
    { name: "sm (Sharp Industrial)", value: "4px", cls: "rounded-sm" },
    { name: "md (Default HUD)", value: "8px", cls: "rounded-md" },
    { name: "lg (Soft Panel)", value: "12px", cls: "rounded-lg" },
  ]

  return (
    <div className="space-y-12">
      {/* Title */}
      <div>
        <h2 className="font-mono text-xl text-accent-cyan tracking-wider flex items-center gap-2">
          <span className="inline-block w-1.5 h-4 bg-accent-cyan animate-pulse" />
          <ScrambleText text="DESIGN_TOKENS_MANIFEST" scrambleOn="mount" />
        </h2>
        <p className="text-slate-400 text-sm mt-1 font-mono">
          SYSTEM CONSTANTS // HARDWARE SPECS FOR STYLING INTERFACES
        </p>
      </div>

      {/* Colors Grid */}
      <div className="space-y-6">
        <h3 className="font-mono text-sm text-slate-300 border-b border-border-subtle pb-2 tracking-widest uppercase">
          01. COLOR PALETTES
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Backgrounds */}
          <SpotlightCard className="p-5 flex flex-col justify-between min-h-[250px]" spotlightColor="0, 240, 255">
            <div>
              <div className="text-accent-cyan font-mono text-xs tracking-wider mb-4">[THEME_BACKGROUNDS]</div>
              <div className="space-y-3">
                {colors.backgrounds.map((bg) => (
                  <div key={bg.name} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded border border-border-subtle shrink-0 ${bg.tailwind}`} />
                    <div className="font-mono text-xs">
                      <div className="text-slate-200 font-bold">{bg.name}</div>
                      <div className="text-slate-400 text-[10px]">{bg.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Borders */}
          <SpotlightCard className="p-5 flex flex-col justify-between min-h-[250px]" spotlightColor="139, 92, 246">
            <div>
              <div className="text-accent-violet font-mono text-xs tracking-wider mb-4">[HUD_BORDERS]</div>
              <div className="space-y-4">
                {colors.borders.map((b) => (
                  <div key={b.name} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-slate-200 font-bold">{b.name}</span>
                      <span className="font-mono text-[10px] text-slate-400">{b.hex}</span>
                    </div>
                    <div className={`h-8 rounded flex items-center justify-center bg-surface-elevated ${b.tailwind}`}>
                      <span className="font-mono text-[9px] text-slate-500">BORDER PREVIEW</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Accents */}
          <SpotlightCard className="p-5 flex flex-col justify-between min-h-[250px]" spotlightColor="16, 185, 129">
            <div>
              <div className="text-accent-emerald font-mono text-xs tracking-wider mb-4">[NEON_STATUS_ACCENTS]</div>
              <div className="space-y-3">
                {colors.accents.map((acc) => (
                  <div key={acc.name} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded border border-white/10 shrink-0 ${acc.tailwind}`} />
                    <div className="font-mono text-xs">
                      <div className="text-slate-200 font-bold">{acc.name}</div>
                      <div className="text-slate-400 text-[10px]">{acc.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-6">
        <h3 className="font-mono text-sm text-slate-300 border-b border-border-subtle pb-2 tracking-widest uppercase">
          02. TYPOGRAPHY SYSTEM
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {typography.map((font) => (
            <SpotlightCard key={font.name} className="p-5" spotlightColor="0, 240, 255">
              <div className="font-mono text-xs text-slate-400 mb-2">[{font.name}]</div>
              <div className="font-mono text-lg text-accent-cyan font-bold mb-4">{font.family}</div>
              <div className={`p-4 rounded bg-canvas border border-border-subtle text-slate-200 break-all leading-relaxed ${font.cls}`}>
                {font.sample}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Radii */}
      <div className="space-y-6">
        <h3 className="font-mono text-sm text-slate-300 border-b border-border-subtle pb-2 tracking-widest uppercase">
          03. HARDWARE CORNER RADII
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {radii.map((rad) => (
            <SpotlightCard key={rad.name} className="p-5 flex flex-col justify-between" spotlightColor="245, 158, 11">
              <div>
                <div className="font-mono text-xs text-slate-400 mb-1">[{rad.name}]</div>
                <div className="font-mono text-base text-slate-200 font-bold mb-4">{rad.value}</div>
              </div>
              <div className={`h-16 bg-surface-elevated border border-border-highlight/30 ${rad.cls} flex items-center justify-center`}>
                <span className="font-mono text-[10px] text-accent-cyan">RADIUS PREVIEW</span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  )
}
