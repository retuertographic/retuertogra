import localFont from "next/font/local";

// Self-hosted fonts (latin subset from Google Fonts, SIL Open Font License):
// the build never downloads anything, so it can't fail on a network hiccup.
// Files live in src/fonts/.

const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../../fonts/poppins-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/poppins-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/poppins-latin-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/poppins-latin-700.woff2", weight: "700", style: "normal" },
  ],
});

const figtree = localFont({
  variable: "--font-figtree",
  display: "swap",
  src: "../../fonts/figtree-latin-variable.woff2",
  weight: "400 700",
});

export const fontVariables = `${poppins.variable} ${figtree.variable}`;
