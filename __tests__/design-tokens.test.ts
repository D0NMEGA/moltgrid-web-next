/**
 * TDD tests for Task 2: MoltGrid design tokens and preview page
 * These tests verify file contents match the required design system specification.
 */
import fs from "fs";
import path from "path";

const ROOT = path.join(__dirname, "..");

function readFile(relative: string): string {
  return fs.readFileSync(path.join(ROOT, relative), "utf-8");
}

describe("globals.css -- MoltGrid design tokens", () => {
  let css: string;
  beforeAll(() => {
    css = readFile("app/globals.css");
  });

  const requiredTokens = [
    "--bg: #0a0a0f",
    "--surface: #12121a",
    "--surface2: #1a1a26",
    "--border: #2a2a3a",
    "--text: #e4e4ef",
    "--text-dim: #7a7a92",
    "--accent: #ff3333",
    "--accent-dim: #cc2828",
    "--accent-glow: rgba(255, 51, 51, 0.15)",
    "--red: #ff4444",
    "--yellow: #ffcc00",
    "--blue: #4488ff",
    "--purple: #bb88ff",
    "--green: #00ff88",
    "--green-glow: rgba(0, 255, 136, 0.15)",
  ];

  test.each(requiredTokens)("contains CSS custom property %s", (token) => {
    expect(css).toContain(token);
  });

  test("contains @theme inline block", () => {
    expect(css).toContain("@theme inline");
  });

  test("@theme inline maps --color-accent to var(--accent)", () => {
    expect(css).toContain("--color-accent: var(--accent)");
  });

  test("@theme inline maps --font-sans to Space Grotesk variable", () => {
    expect(css).toContain("--font-sans: var(--font-space-grotesk)");
  });

  test("@theme inline maps --font-mono to JetBrains Mono variable", () => {
    expect(css).toContain("--font-mono: var(--font-jetbrains-mono)");
  });

  test("shadcn semantic var --background maps to var(--bg)", () => {
    expect(css).toContain("--background: var(--bg)");
  });

  test("shadcn semantic var --primary maps to var(--accent)", () => {
    expect(css).toContain("--primary: var(--accent)");
  });
});

describe("layout.tsx -- root layout with dark class and MoltGrid fonts", () => {
  let layout: string;
  beforeAll(() => {
    layout = readFile("app/layout.tsx");
  });

  test("imports Space_Grotesk from next/font/google", () => {
    expect(layout).toContain("Space_Grotesk");
  });

  test("imports JetBrains_Mono from next/font/google", () => {
    expect(layout).toContain("JetBrains_Mono");
  });

  test("applies dark class to html element", () => {
    expect(layout).toContain("dark");
  });

  test("applies bg-bg and text-text classes", () => {
    expect(layout).toContain("bg-bg");
    expect(layout).toContain("text-text");
  });
});

describe("page.tsx -- design token preview page", () => {
  let page: string;
  beforeAll(() => {
    page = readFile("app/page.tsx");
  });

  test("uses bg-accent class for red accent button", () => {
    expect(page).toContain("bg-accent");
  });

  test("uses text-accent class", () => {
    expect(page).toContain("text-accent");
  });

  test("uses font-mono class for code typography", () => {
    expect(page).toContain("font-mono");
  });

  test("uses bg-bg class for dark background", () => {
    expect(page).toContain("bg-bg");
  });
});
