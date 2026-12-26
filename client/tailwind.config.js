export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        page: "var(--page)",
        paper: "var(--paper)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        sage: "var(--sage)",
        sand: "var(--sand)",
        oxblood: "var(--oxblood)",
        accent: "var(--accent)",
        positive: "var(--positive)",
        risk: "var(--risk)",
      },
      fontFamily: {
        display: ["var(--display)"],
        sans: ["var(--sans)"],
        mono: ["var(--mono)"],
      },
    },
  },
};
