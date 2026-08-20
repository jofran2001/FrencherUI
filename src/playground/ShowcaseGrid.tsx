import React from "react"
import { componentsData } from "./components-data"
import { GlowButton } from "../components/GlowButton"
import { SpotlightCard } from "../components/SpotlightCard"
import { TerminalChip } from "../components/TerminalChip"
import { GlassDock, GlassDockItem } from "../components/GlassDock"
import { ScrambleText } from "../components/ScrambleText"
import { Copy, Check, Cpu, Shield, Terminal, Settings2, Code, Eye } from "lucide-react"

// Dedicated GlassDock wrapper to hold its own state inside the showcase
function GlassDockPreviewHelper({ selectedTab }: { selectedTab: string }) {
  const [active, setActive] = React.useState(selectedTab)

  React.useEffect(() => {
    setActive(selectedTab)
  }, [selectedTab])

  return (
    <div className="py-6 px-4 bg-canvas/40 border border-border-subtle rounded-md flex items-center justify-center min-w-[280px]">
      <GlassDock>
        <GlassDockItem
          active={active === "CORE"}
          onClick={() => setActive("CORE")}
          icon={<Cpu className="h-3.5 w-3.5" />}
        >
          CORE
        </GlassDockItem>
        <GlassDockItem
          active={active === "NETWORK"}
          onClick={() => setActive("NETWORK")}
          icon={<Terminal className="h-3.5 w-3.5" />}
        >
          NETWORK
        </GlassDockItem>
        <GlassDockItem
          active={active === "SECURITY"}
          onClick={() => setActive("SECURITY")}
          icon={<Shield className="h-3.5 w-3.5" />}
        >
          SECURITY
        </GlassDockItem>
      </GlassDock>
    </div>
  )
}

export function ShowcaseGrid({ activeComponentId }: { activeComponentId: string }) {
  const component = componentsData.find((c) => c.id === activeComponentId) || componentsData[0]
  
  // State to hold prop selections dynamically
  const [propsState, setPropsState] = React.useState<Record<string, any>>({})
  const [copied, setCopied] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<"preview" | "code">("preview")

  // Reset/Initialize props state when component changes
  React.useEffect(() => {
    const initialState: Record<string, any> = {}
    component.props.forEach((prop) => {
      initialState[prop.name] = prop.defaultValue
    })
    setPropsState(initialState)
    setActiveTab("preview")
    setCopied(false)
  }, [component])

  const handlePropChange = (name: string, value: any) => {
    setPropsState((prev) => ({ ...prev, [name]: value }))
  }

  const generatedCode = component.getCode(propsState)

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy code to clipboard", err)
    }
  }

  // Render the selected component live with state props
  const renderLiveComponent = () => {
    switch (component.id) {
      case "glow-button":
        return (
          <div className="flex flex-col items-center justify-center p-8 bg-canvas/30 border border-border-subtle rounded-md min-h-[220px] w-full">
            <GlowButton
              variant={propsState.variant}
              glowColor={propsState.glowColor}
              loading={propsState.loading}
              disabled={propsState.disabled}
              leftIcon={<Terminal className="h-4 w-4" />}
            >
              {propsState.buttonText || "BUTTON"}
            </GlowButton>
          </div>
        )

      case "spotlight-card":
        return (
          <div className="flex flex-col items-center justify-center p-8 bg-canvas/30 border border-border-subtle rounded-md min-h-[220px] w-full">
            <SpotlightCard
              spotlightColor={propsState.spotlightColor}
              borderGlow={propsState.borderGlow}
              showCorners={propsState.showCorners}
              className="p-6 w-full max-w-xs font-mono"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="font-mono text-sm text-accent-cyan tracking-wider">
                    {propsState.title || "MAINFRAME"}
                  </h3>
                  <span className="text-[9px] text-accent-emerald bg-accent-emerald/10 px-1.5 py-0.5 rounded select-none border border-accent-emerald/20">
                    SECURE
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-400">
                  <div>NODE: 0x9AF8-D</div>
                  <div>FIREWALL: FULLY_ACTIVE</div>
                  <div>DECRYPTING SYSTEM CORE... [89%]</div>
                </div>
                <div className="h-1 bg-surface-elevated rounded overflow-hidden relative">
                  <div className="absolute inset-y-0 left-0 bg-accent-cyan w-[89%] animate-pulse" />
                </div>
              </div>
            </SpotlightCard>
          </div>
        )

      case "terminal-chip":
        return (
          <div className="flex flex-col items-center justify-center p-8 bg-canvas/30 border border-border-subtle rounded-md min-h-[220px] w-full gap-4">
            <TerminalChip
              status={propsState.status}
              sysCode={propsState.sysCode}
            >
              {propsState.labelText}
            </TerminalChip>
          </div>
        )

      case "glass-dock":
        return (
          <div className="flex flex-col items-center justify-center p-8 bg-canvas/30 border border-border-subtle rounded-md min-h-[220px] w-full">
            <GlassDockPreviewHelper selectedTab={propsState.selectedTab} />
          </div>
        )

      case "scramble-text":
        return (
          <div className="flex flex-col items-center justify-center p-8 bg-canvas/30 border border-border-subtle rounded-md min-h-[220px] w-full text-center">
            <ScrambleText
              text={propsState.text || "HELLO WORLD"}
              scrambleOn={propsState.scrambleOn}
              duration={Number(propsState.duration || 800)}
              speed={Number(propsState.speed || 30)}
              className="text-lg md:text-xl font-bold font-mono tracking-widest text-accent-cyan cyber-glow-text"
            />
            <div className="text-[10px] text-slate-500 font-mono mt-3">
              [HOVER TO TRIGGER EFFECT AGAIN]
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* Central Visualizer Panel */}
      <div className="lg:col-span-2 space-y-6">
        {/* Component Header info */}
        <div>
          <h2 className="font-mono text-xl font-bold tracking-wider text-slate-100 uppercase flex items-center gap-2">
            <span className="w-1.5 h-4 bg-accent-cyan" />
            {component.name}
          </h2>
          <p className="text-slate-400 text-sm mt-1">{component.description}</p>
        </div>

        {/* Preview Tabs */}
        <div className="border border-border-subtle bg-surface-panel rounded-lg overflow-hidden">
          <div className="border-b border-border-subtle px-4 py-2 flex items-center justify-between bg-surface-elevated/35">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono tracking-wider uppercase transition-colors ${
                  activeTab === "preview"
                    ? "bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                PREVIEW
              </button>
              <button
                onClick={() => setActiveTab("code")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono tracking-wider uppercase transition-colors ${
                  activeTab === "code"
                    ? "bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Code className="h-3.5 w-3.5" />
                CODE
              </button>
            </div>

            {/* Copy Button */}
            <GlowButton
              variant="outline"
              glowColor="cyan"
              onClick={handleCopyCode}
              className="px-2.5 py-1.5 h-7 rounded text-[10px]"
              leftIcon={copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            >
              {copied ? "COPIED" : "COPY CODE"}
            </GlowButton>
          </div>

          <div className="p-6 bg-surface-panel/30">
            {activeTab === "preview" ? (
              <div className="flex items-center justify-center min-h-[220px]">
                {renderLiveComponent()}
              </div>
            ) : (
              <div className="relative font-mono text-xs overflow-x-auto max-h-[350px] p-4 bg-[#030712] rounded border border-border-subtle select-text">
                <pre className="text-slate-300 leading-relaxed whitespace-pre">{generatedCode}</pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side Prop Controls Panel */}
      <SpotlightCard className="p-5 space-y-5" spotlightColor="0, 240, 255" showCorners={true}>
        <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
          <Settings2 className="h-4 w-4 text-accent-cyan" />
          <h3 className="font-mono text-xs text-accent-cyan tracking-wider font-bold uppercase">
            CONTROL_PARAMETERS
          </h3>
        </div>

        <div className="space-y-4">
          {component.props.map((prop) => {
            const currentVal = propsState[prop.name] ?? prop.defaultValue

            return (
              <div key={prop.name} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-300 font-bold">{prop.name}</span>
                  <span className="font-mono text-[9px] text-slate-500">{prop.type}</span>
                </div>

                {prop.type === "boolean" && (
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={!!currentVal}
                      onChange={(e) => handlePropChange(prop.name, e.target.checked)}
                      className="w-4 h-4 rounded border-border-subtle bg-canvas text-accent-cyan focus:ring-accent-cyan/50 focus:ring-offset-0 focus:ring-1 focus:outline-none"
                    />
                    <span className="font-mono text-[11px] text-slate-400 hover:text-slate-200">
                      Toggle active state
                    </span>
                  </label>
                )}

                {prop.type === "select" && (
                  <select
                    value={currentVal}
                    onChange={(e) => handlePropChange(prop.name, e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#030712] border border-border-subtle font-mono text-xs text-slate-300 focus:border-accent-cyan focus:outline-none"
                  >
                    {prop.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}

                {prop.type === "text" && (
                  <input
                    type="text"
                    value={currentVal}
                    onChange={(e) => handlePropChange(prop.name, e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#030712] border border-border-subtle font-mono text-xs text-slate-300 focus:border-accent-cyan focus:outline-none"
                  />
                )}

                <p className="text-[10px] text-slate-500 italic mt-0.5 leading-snug">
                  {prop.description}
                </p>
              </div>
            )
          })}
        </div>
      </SpotlightCard>
    </div>
  )
}
