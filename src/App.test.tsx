import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import App from './App';

// jsdom 没有 IntersectionObserver，首页滚动联动用一个空实现替代
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

describe('App 的路由与锚点容错', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);
    vi.stubGlobal('scrollTo', vi.fn());
  });

  it('非法锚点（#1）不会抛错，页面照常渲染', () => {
    window.history.replaceState(null, '', '/#1');
    expect(() => render(<App />)).not.toThrow();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('畸形转义锚点也不会白屏', () => {
    window.history.replaceState(null, '', '/#%');
    expect(() => render(<App />)).not.toThrow();
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('未知路径落到 404 页', () => {
    window.history.replaceState(null, '', '/no-such-page');
    render(<App />);
    expect(screen.getByText('这一页不在了')).toBeInTheDocument();
  });
});
