import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

describe('design-tokens', () => {
  const globalsPath = resolve(__dirname, '../app/globals.css');

  it('globals.css contains all 15 MoltGrid CSS custom properties', () => {
    const css = readFileSync(globalsPath, 'utf-8');
    const requiredTokens = [
      '--bg:', '--surface:', '--surface2:', '--border:',
      '--text:', '--text-dim:', '--accent:', '--accent-dim:',
      '--accent-glow:', '--red:', '--yellow:', '--blue:',
      '--purple:', '--green:', '--green-glow:',
    ];
    for (const token of requiredTokens) {
      expect(css).toContain(token);
    }
  });

  it('globals.css contains @theme inline block', () => {
    const css = readFileSync(globalsPath, 'utf-8');
    expect(css).toContain('@theme inline');
    expect(css).toContain('--color-bg:');
    expect(css).toContain('--color-accent:');
    expect(css).toContain('--font-sans:');
    expect(css).toContain('--font-mono:');
  });

  it('layout.tsx has dark class on html element', () => {
    const layout = readFileSync(resolve(__dirname, '../app/layout.tsx'), 'utf-8');
    expect(layout).toContain('dark');
    expect(layout).toContain('Space_Grotesk');
    expect(layout).toContain('JetBrains_Mono');
  });
});
