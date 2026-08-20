/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#030712",
        surface: {
          panel: "#0B1120",
          elevated: "#111C35",
          glass: "rgba(11, 17, 32, 0.65)",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          highlight: "rgba(0, 240, 255, 0.35)",
        },
        accent: {
          cyan: "#00F0FF",
          violet: "#8B5CF6",
          emerald: "#10B981",
          amber: "#F59E0B",
        }
      },
      fontFamily: {
        sans: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "Geist Mono", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
      },
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(0, 240, 255, 0.35)',
        'glow-violet': '0 0 15px rgba(139, 92, 246, 0.35)',
        'glow-cyan-strong': '0 0 25px rgba(0, 240, 255, 0.65)',
        'glow-violet-strong': '0 0 25px rgba(139, 92, 246, 0.65)',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
