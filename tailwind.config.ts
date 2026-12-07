import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      colors: {
        paper: "#f7f3ec",
        sand: "#efe6d8",
        ink: "#1b1614",
        muted: "#4e4740",
        line: "#d9d0c2",
        accent: {
          DEFAULT: "#8c2f2f",
          dark: "#6f2222",
        },
      },
      maxWidth: {
        shell: "1240px",
      },
    },
  },
  plugins: [],
}

export default config
