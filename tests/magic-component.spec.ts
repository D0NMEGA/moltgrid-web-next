import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

describe('magic-component', () => {
  it('hero-badge.tsx exists in components/moltgrid/', () => {
    const badgePath = resolve(__dirname, '../components/moltgrid/hero-badge.tsx');
    expect(existsSync(badgePath)).toBe(true);
  });

  it('hero-badge uses MoltGrid design tokens (not default blue/gray)', () => {
    const badgePath = resolve(__dirname, '../components/moltgrid/hero-badge.tsx');
    const badge = readFileSync(badgePath, 'utf-8');
    // Must use at least one MoltGrid token class
    const hasMoltGridToken = badge.includes('accent') || badge.includes('surface') || badge.includes('border-custom');
    expect(hasMoltGridToken).toBe(true);
    // Must NOT use default blue/gray
    expect(badge).not.toContain('blue-500');
    expect(badge).not.toContain('gray-500');
  });

  it('page.tsx imports and renders hero-badge', () => {
    const pagePath = resolve(__dirname, '../app/page.tsx');
    const page = readFileSync(pagePath, 'utf-8');
    expect(page).toContain('hero-badge');
  });
});
