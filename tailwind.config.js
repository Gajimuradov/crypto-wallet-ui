module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        commonaction: "var(--commonaction)",
        lighttextmain: "var(--lighttextmain)",
        nightbgadditional: "var(--nightbgadditional)",
        nightbgborder: "var(--nightbgborder)",
        nightbgprimary: "var(--nightbgprimary)",
        nighttextinverse: "var(--nighttextinverse)",
        nighttextmain: "var(--nighttextmain)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "geist-text-10-medium": "var(--geist-text-10-medium-font-family)",
        "geist-text-10-regular": "var(--geist-text-10-regular-font-family)",
        "geist-text-12-medium": "var(--geist-text-12-medium-font-family)",
        "geist-text-12-regular": "var(--geist-text-12-regular-font-family)",
        "geist-text-14-medium": "var(--geist-text-14-medium-font-family)",
        "geist-text-14-regular": "var(--geist-text-14-regular-font-family)",
        "geist-text-16-regular": "var(--geist-text-16-regular-font-family)",
        "geist-text-18-regular": "var(--geist-text-18-regular-font-family)",
        "inter-text-10-regular": "var(--inter-text-10-regular-font-family)",
        "inter-text-12-medium": "var(--inter-text-12-medium-font-family)",
        "inter-text-14-regular": "var(--inter-text-14-regular-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      boxShadow: { "liquid-glass": "var(--liquid-glass)" },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};
