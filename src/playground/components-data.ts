export interface ComponentProp {
  name: string
  type: "select" | "boolean" | "text"
  options?: string[]
  defaultValue: any
  description: string
}

export interface ComponentData {
  id: string
  name: string
  description: string
  props: ComponentProp[]
  getCode: (props: Record<string, any>) => string
}

export const componentsData: ComponentData[] = [
  {
    id: "glow-button",
    name: "GlowButton",
    description: "Futuristic action button with neon glows, loading spin triggers, and dynamic shimmer sweeping borders.",
    props: [
      {
        name: "variant",
        type: "select",
        options: ["primary", "outline", "ghost", "shimmer"],
        defaultValue: "primary",
        description: "Visual variant of the button."
      },
      {
        name: "glowColor",
        type: "select",
        options: ["cyan", "violet", "emerald", "amber"],
        defaultValue: "cyan",
        description: "Neon glow accent color."
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: false,
        description: "Displays a loading spinner and disables interactivity."
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: false,
        description: "Standard disabled button state."
      },
      {
        name: "buttonText",
        type: "text",
        defaultValue: "ACCESS MAIN CONSOLE",
        description: "Label text shown inside the button."
      }
    ],
    getCode: (p) => `import { GlowButton } from 'frencher-ui'
import { Terminal } from 'lucide-react'

export default function Demo() {
  return (
    <GlowButton
      variant="${p.variant}"
      glowColor="${p.glowColor}"${p.loading ? "\n      loading" : ""}${p.disabled ? "\n      disabled" : ""}
      leftIcon={<Terminal className="h-4 w-4" />}
    >
      ${p.buttonText}
    </GlowButton>
  )
}`
  },
  {
    id: "spotlight-card",
    name: "SpotlightCard",
    description: "Interactive card layout that projects a radial tracking gradient following your exact cursor position.",
    props: [
      {
        name: "spotlightColor",
        type: "select",
        options: ["0, 240, 255", "139, 92, 246", "16, 185, 129", "245, 158, 11"],
        defaultValue: "0, 240, 255",
        description: "RGB neon highlight sweep color."
      },
      {
        name: "borderGlow",
        type: "boolean",
        defaultValue: true,
        description: "Glows borders on hovering."
      },
      {
        name: "showCorners",
        type: "boolean",
        defaultValue: true,
        description: "Displays HUD tech corner brackets."
      },
      {
        name: "title",
        type: "text",
        defaultValue: "MAINFRAME DATABASE",
        description: "Card header text."
      }
    ],
    getCode: (p) => `import { SpotlightCard } from 'frencher-ui'

export default function Demo() {
  return (
    <SpotlightCard
      spotlightColor="${p.spotlightColor}"
      borderGlow={${p.borderGlow}}
      showCorners={${p.showCorners}}
      className="p-6 max-w-sm"
    >
      <div className="space-y-2">
        <h3 className="font-mono text-sm text-accent-cyan tracking-wider">${p.title}</h3>
        <p className="text-xs text-slate-400 font-mono">
          STATUS: ENCRYPTED // LAYER 3 SECURE<br/>
          SECTOR: SE-9B // INTEL DETECTED
        </p>
      </div>
    </SpotlightCard>
  )
}`
  },
  {
    id: "terminal-chip",
    name: "TerminalChip",
    description: "A compact badge displaying status metrics with a pulsing signal ping and retro monospace tags.",
    props: [
      {
        name: "status",
        type: "select",
        options: ["active", "idle", "error", "loading"],
        defaultValue: "active",
        description: "Status state (binds colors and ping speed)."
      },
      {
        name: "sysCode",
        type: "text",
        defaultValue: "SYS::ACTIVE",
        description: "Monospace code prefix inside brackets."
      },
      {
        name: "labelText",
        type: "text",
        defaultValue: "CONNECTED",
        description: "Badge main status text label."
      }
    ],
    getCode: (p) => `import { TerminalChip } from 'frencher-ui'

export default function Demo() {
  return (
    <TerminalChip
      status="${p.status}"
      sysCode="${p.sysCode}"
    >
      ${p.labelText}
    </TerminalChip>
  )
}`
  },
  {
    id: "glass-dock",
    name: "GlassDock",
    description: "Suspended navigation bar with high-end glassmorphism and slide-active highlight states using Framer Motion.",
    props: [
      {
        name: "layoutId",
        type: "text",
        defaultValue: "playground-dock",
        description: "Unique Framer Motion layout transition namespace."
      },
      {
        name: "selectedTab",
        type: "select",
        options: ["CORE", "NETWORK", "SECURITY"],
        defaultValue: "CORE",
        description: "The currently active selected tab item."
      }
    ],
    getCode: (p) => `import { GlassDock, GlassDockItem } from 'frencher-ui'
import { Terminal, Shield, Cpu } from 'lucide-react'
import React from 'react'

export default function Navigation() {
  const [active, setActive] = React.useState("${p.selectedTab}")

  return (
    <GlassDock>
      <GlassDockItem
        active={active === 'CORE'}
        onClick={() => setActive('CORE')}
        icon={<Cpu className="h-3.5 w-3.5" />}
      >
        CORE
      </GlassDockItem>
      <GlassDockItem
        active={active === 'NETWORK'}
        onClick={() => setActive('NETWORK')}
        icon={<Terminal className="h-3.5 w-3.5" />}
      >
        NETWORK
      </GlassDockItem>
      <GlassDockItem
        active={active === 'SECURITY'}
        onClick={() => setActive('SECURITY')}
        icon={<Shield className="h-3.5 w-3.5" />}
      >
        SECURITY
      </GlassDockItem>
    </GlassDock>
  )
}`
  },
  {
    id: "scramble-text",
    name: "ScrambleText",
    description: "Futuristic text decoding script that scrambles random characters before revealing correct output on mount or hover.",
    props: [
      {
        name: "text",
        type: "text",
        defaultValue: "INITIALIZING PROTOCOL...",
        description: "The end decoded text string output."
      },
      {
        name: "scrambleOn",
        type: "select",
        options: ["mount", "hover", "both"],
        defaultValue: "both",
        description: "Determines the trigger action for scrambling."
      },
      {
        name: "duration",
        type: "select",
        options: ["400", "800", "1500", "3000"],
        defaultValue: "800",
        description: "Total effect run-time duration in milliseconds."
      },
      {
        name: "speed",
        type: "select",
        options: ["15", "30", "60", "120"],
        defaultValue: "30",
        description: "Tick interval in milliseconds between letters updates."
      }
    ],
    getCode: (p) => `import { ScrambleText } from 'frencher-ui'

export default function Demo() {
  return (
    <ScrambleText
      text="${p.text}"
      scrambleOn="${p.scrambleOn}"
      duration={${p.duration}}
      speed={${p.speed}}
      className="text-lg font-bold text-accent-cyan"
    />
  )
}`
  }
]
