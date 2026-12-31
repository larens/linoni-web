import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Hero from './Hero';
import { HERO } from '../data/site';
import { RELEASE } from '../data/downloads';

const renderHero = () =>
  render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>,
  );

describe('Hero（B1）', () => {
  it('首屏主张来自 site.ts，不写死版本号', () => {
    renderHero();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(HERO.title);
    expect(screen.getByText(new RegExp(`v${RELEASE.version.replace(/\./g, '\\.')}`))).toBeInTheDocument();
  });

  it('主 CTA 指向下载页，次 CTA 指向机制页', () => {
    renderHero();
    const primary = screen.getByRole('link', { name: '下载 Android 版' });
    const secondary = screen.getByRole('link', { name: '看它怎么做到的' });
    expect(primary).toHaveAttribute('href', '/download');
    expect(secondary).toHaveAttribute('href', '/how-it-works');
  });

  it('不再出现无出处的下载量或桌面端下载入口', () => {
    renderHero();
    expect(document.body.textContent).not.toMatch(/Downloads/i);
    expect(document.body.textContent).not.toMatch(/macOS|Windows/);
  });
});
