import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                "primary": "#95c901",
                "secondary": "#c6ff1a",
                "solutions-primary": "#1a1c1c",
                "primary-light": "#95FF77",
                "primary-dim": "#3da10b",
                "dark-main": "#1A1C1B",
                "total-dark": "#000000",
                "dark-surface": "#2A2E2E",
                "dark-muted": "#555D58",
                "bg-light": "#F9FAFA",
                "tech-silver": "#E2E4E3",
                "dark-forest": "#0B1A13",
                "glass-border": "rgba(255, 255, 255, 0.1)",

                // Vision Console Specific
                "cv-primary": "#bfff00",
                "background-base": "#09090b",
                "background-surface": "#121214",
                "surface-highlight": "#1e1e22",
                "accent-blue": "#3b82f6",
                "border-subtle": "rgba(255,255,255,0.08)",
                "bg-glow-silver": "#E2E4E3",

                // ASR Dashboard Specific
                "asr-primary": "#981034",
                "asr-background-light": "#f6f8f5",
                "asr-background-dark": "#121212",
                "asr-surface-dark": "#1e1e1e",
                "asr-border-dark": "#333333",
                "asr-text-secondary": "#a1a1aa",
            },
            fontFamily: {
                "display": ["var(--font-manrope)", "sans-serif"],
                "heading": ["var(--font-space-grotesk)", "sans-serif"],
                "sans": ["var(--font-inter)", "sans-serif"],
                "mono": ["var(--font-space-mono)", "monospace"],
                "righteous": ["var(--font-righteous)", "sans-serif"],

                // Vision Console Specific (using existing sans/mono generally, but adding specific fallback if needed)
                // In cv.html: font-sans is Inter, mono is JetBrains Mono. 
                // We have Inter as 'sans'. We have Space Mono as 'mono'. 
                // We'll trust Space Mono is close enough to JetBrains Mono per plan, or alias 'cv-mono' to space mono for now.
                "cv-mono": ["var(--font-space-mono)", "monospace"],
            },
            backgroundImage: {
                'prismatic-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                'rainbow-border': 'linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)',
                'grid-pattern': "linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)",
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 3s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-1000px 0' },
                    '100%': { backgroundPosition: '1000px 0' },
                }
            },
            borderRadius: {
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
};
export default config;
