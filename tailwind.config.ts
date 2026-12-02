import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dfe9ff",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e40af",
        },
        // Speaking-rooms semantic tokens ("calm, warm evening classroom").
        // Light value first, dark value second — use as e.g.
        // bg-paper dark:bg-paperDark. Other pages keep brand/slate.
        paper: "#FDFBF7",
        paperDark: "#0F1E1D",
        surface: "#FFFFFF",
        surfaceDark: "#162E2C",
        sand: "#F5F1E8",
        sandDark: "#1E3A37",
        ink: "#1C1917",
        inkDark: "#F2F7F6",
        muted: "#57534E",
        mutedDark: "#A8BFB9",
        accent: {
          DEFAULT: "#0F766E",
          hover: "#115E59",
          light: "#2DD4BF",
          lightHover: "#5EEAD4",
          tint: "#F0FDFA",
          tintDark: "#134E4A",
          ring: "#0D9488",
        },
        line: "#E7E5E4",
        lineDark: "#2A4A46",
        okText: "#15803D",
        okTextDark: "#86EFAC",
        okBg: "#F0FDF4",
        okBgDark: "#14532D",
        okBorder: "#BBF7D0",
        okBorderDark: "#166534",
        warnText: "#92400E",
        warnTextDark: "#FCD34D",
        warnBg: "#FFFBEB",
        warnBgDark: "#451A03",
        warnBorder: "#FDE68A",
        warnBorderDark: "#78350F",
        errText: "#B91C1C",
        errTextDark: "#FCA5A5",
        errBg: "#FEF2F2",
        errBgDark: "#450A0A",
        errBorder: "#FECACA",
        errBorderDark: "#7F1D1D",
        chipAmberText: "#92400E",
        chipAmberTextDark: "#FCD34D",
        chipTerraText: "#9A3412",
        chipTerraTextDark: "#FDBA74",
        chipTerraBg: "#FFF7ED",
        // Secondary warm accent — terracotta, used sparingly (eyebrows,
        // one icon tile, "today" markers). Never a gradient.
        terra: {
          DEFAULT: "#C2410C",
          hover: "#9A3412",
          light: "#FDBA74",
          tint: "#FFF7ED",
          tintDark: "#431407",
          ring: "#EA580C",
        },
        // Deep classroom green for the footer and final call-to-action band.
        chalk: "#14302D",
        chalkText: "#E9F2F0",
        chalkMuted: "#A8BFB9",
      },
      fontFamily: {
        display: ["var(--font-nunito)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
