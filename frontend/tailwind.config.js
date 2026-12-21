/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          bg: "#09090B",
          sidebar: "#0C0C0E",
          card: "#121215",
          elevated: "#18181C",
          border: "#27272A",
          borderHover: "#3F3F46",
          text: "#FAFAFA",
          muted: "#A1A1AA",
          subtle: "#71717A",
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "monospace"
        ]
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(0, 0, 0, 0.45)",
        modal: "0 24px 48px -12px rgba(0, 0, 0, 0.75)",
      }
    },
  },
  plugins: [],
}
