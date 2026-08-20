import React from "react"
import { GlassDock, GlassDockItem } from "../components/GlassDock"
import { ShowcaseGrid } from "./ShowcaseGrid"
import { TokensViewer } from "./TokensViewer"
import { TerminalChip } from "../components/TerminalChip"
import { ScrambleText } from "../components/ScrambleText"
import { componentsData } from "./components-data"
import { Cpu, Copy, Check, Activity, Globe, Code, Layers } from "lucide-react"

export function App() {
  const [activeTab, setActiveTab] = React.useState<"components" | "tokens">("components")
  const [activeComponentId, setActiveComponentId] = React.useState("glow-button")
  const [copiedInstall, setCopiedInstall] = React.useState(false)

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm install frencher-ui")
      setCopiedInstall(true)
      setTimeout(() => setCopiedInstall(false), 2000)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="relative min-h-screen bg-canvas text-slate-200 overflow-x-hidden flex flex-col dot-grid">
      {/* Glow aura effects in background */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-cyan/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-violet/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Futuristic Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 hud-scanline opacity-30 select-none" />

      {/* Header Bar */}
      <header className="border-b border-border-subtle bg-surface-panel/40 backdrop-blur-md sticky top-0 z-40 select-none">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-border-highlight bg-surface-elevated/50 flex items-center justify-center text-accent-cyan shadow-glow-cyan animate-pulse">
              <Cpu className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="font-mono text-sm tracking-widest font-bold text-slate-100 flex items-center gap-1.5">
                <ScrambleText text="FRENCHER_UI" scrambleOn="mount" />
                <span className="text-[9px] text-accent-cyan border border-accent-cyan/30 px-1 py-0.5 rounded font-normal leading-none">
                  V0.1.0
                </span>
              </span>
            </div>
          </div>

          {/* Navigation Dock */}
          <div className="hidden md:flex">
            <GlassDock>
              <GlassDockItem
                active={activeTab === "components"}
                onClick={() => setActiveTab("components")}
                icon={<Code className="h-3.5 w-3.5" />}
              >
                COMPONENTS
              </GlassDockItem>
              <GlassDockItem
                active={activeTab === "tokens"}
                onClick={() => setActiveTab("tokens")}
                icon={<Layers className="h-3.5 w-3.5" />}
              >
                DESIGN TOKENS
              </GlassDockItem>
            </GlassDock>
          </div>

          {/* Install Command Clipboard */}
          <div
            onClick={handleCopyInstall}
            className="flex items-center gap-2.5 font-mono text-[11px] bg-[#030712] border border-border-subtle hover:border-accent-cyan/40 px-3.5 py-2 rounded-md cursor-pointer select-none transition-all duration-300 active:scale-95 text-slate-300 hover:text-white"
          >
            <span className="text-accent-cyan font-bold">$</span>
            <span>npm i frencher-ui</span>
            {copiedInstall ? (
              <Check className="h-3.5 w-3.5 text-accent-emerald animate-pulse" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-slate-500 hover:text-accent-cyan" />
            )}
          </div>
        </div>
      </header>

      {/* Main Showcase Panel Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8 relative z-10">
        
        {/* Active Tab Responsive Navigation (for mobile) */}
        <div className="flex md:hidden justify-center mb-2">
          <GlassDock className="w-full">
            <GlassDockItem
              active={activeTab === "components"}
              onClick={() => setActiveTab("components")}
              className="flex-1 py-2"
            >
              COMPONENTS
            </GlassDockItem>
            <GlassDockItem
              active={activeTab === "tokens"}
              onClick={() => setActiveTab("tokens")}
              className="flex-1 py-2"
            >
              TOKENS
            </GlassDockItem>
          </GlassDock>
        </div>

        {activeTab === "components" ? (
          <>
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 shrink-0 space-y-6 select-none">
              <div>
                <h3 className="font-mono text-[10px] text-slate-500 tracking-widest font-bold uppercase mb-3">
                  01. INTERACTIVE COMPONENTS
                </h3>
                <nav className="space-y-1.5">
                  {componentsData.map((comp) => (
                    <button
                      key={comp.id}
                      onClick={() => setActiveComponentId(comp.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded font-mono text-xs uppercase tracking-wider text-left transition-all duration-300 border ${
                        activeComponentId === comp.id
                          ? "bg-accent-cyan/10 border-accent-cyan/35 text-accent-cyan shadow-[0_0_8px_rgba(0,240,255,0.1)]"
                          : "bg-surface-panel/30 border-transparent text-slate-400 hover:text-slate-200 hover:bg-surface-panel/60"
                      }`}
                    >
                      <span>{comp.name}</span>
                      {activeComponentId === comp.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-glow-cyan animate-ping" />
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Sidebar Tech Info Box */}
              <div className="border border-border-subtle bg-surface-panel/40 p-4 rounded-md space-y-3 font-mono text-[10px] text-slate-400">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-300 font-bold uppercase">MAINFRAME STATUS</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-ping" />
                    <span className="text-accent-emerald text-[9px]">ONLINE</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>HOST PROTOCOL</span>
                    <span className="text-slate-200">HTTPS / VERCEL</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TARGET ENGINE</span>
                    <span className="text-slate-200">REACT v18.3.1</span>
                  </div>
                  <div className="flex justify-between">
                    <span>STYLING LAYER</span>
                    <span className="text-slate-200">TAILWIND CSS</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Display Component Visualizer */}
            <div className="flex-1 min-w-0">
              <ShowcaseGrid activeComponentId={activeComponentId} />
            </div>
          </>
        ) : (
          <div className="flex-1 min-w-0">
            <TokensViewer />
          </div>
        )}
      </main>

      {/* Cyber System Footer Bar */}
      <footer className="border-t border-border-subtle bg-[#030712]/80 backdrop-blur-md select-none mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500">
          <div className="flex items-center gap-4">
            <TerminalChip status="active" sysCode="SECURE::NET" className="px-2 py-0.5" label="HUD CONTEXT CONNECTED" />
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-accent-cyan" />
              <span>GATEWAY IP: 104.244.42.1</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-accent-violet animate-pulse" />
            <span>FRENCHERUI CORE INTEGRITY 100%</span>
          </div>
          <div>
            <span>© {new Date().getFullYear()} — CYBERNETIC DESIGN LABS</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
