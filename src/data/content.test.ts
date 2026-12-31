import { describe, it, expect } from 'vitest';
import { changelog, recentUpdates } from '../data/changelog';
import { RELEASE, USAGE_TIERS } from '../data/downloads';
import { scenarios } from '../data/scenarios';
import { DEPLOY, HERO, MECHANISM, SERVER_OWNED } from '../data/site';

describe('版本号单一来源', () => {
  it('/changelog 首条版本等于 RELEASE.version', () => {
    expect(changelog[0].version.replace(/^v/, '')).toBe(RELEASE.version);
  });

  it('首页 B12 的更新摘要只取当前产品线（assistant 时期）', () => {
    expect(recentUpdates.length).toBeGreaterThan(0);
    expect(recentUpdates.length).toBeLessThanOrEqual(3);
    expect(recentUpdates.every((item) => item.era === 'assistant')).toBe(true);
    expect(recentUpdates.map((item) => item.version)).not.toContain('v3.0.1');
  });
});

describe('面向普通用户的用词（AC-P1-32 / AC-P1-14）', () => {
  // B1–B9 不得出现安装与技术词汇
  const installWords = /安装|部署|服务端|服务器|nginx|端口|补丁|Router|Worker|token|额度上限|幂等|SSE|WebSocket/i;
  // B1–B11 不得出现技术名词
  const techWords = /服务端|Router|Worker|token|幂等|MCP|SSE|WebSocket|nginx/i;

  const homeEarly = [
    HERO.title,
    HERO.subtitle,
    HERO.footnote,
    MECHANISM.title,
    MECHANISM.subtitle,
    MECHANISM.boundary,
    ...MECHANISM.cards.flatMap((card) => [card.title, card.body, card.not]),
    ...scenarios.flatMap((scenario) => [
      scenario.title,
      scenario.goal,
      ...scenario.steps,
      scenario.boundary,
      scenario.cta,
    ]),
  ].join('\n');

  it('B1–B9 不含安装与技术词汇', () => {
    const hit = homeEarly.match(installWords);
    expect(hit?.[0]).toBeUndefined();
  });

  it('B10 用归属感描述，不出现服务端等词', () => {
    const text = [SERVER_OWNED.title, ...SERVER_OWNED.points, SERVER_OWNED.closing].join('\n');
    expect(text).toMatch(/Mac mini|旧笔记本|NAS/);
    expect(text).not.toMatch(techWords);
  });

  it('B11 只讲怎么装，也不出现技术名词', () => {
    const text = [
      DEPLOY.title,
      ...DEPLOY.steps.flatMap((step) => [step.title, step.body]),
      DEPLOY.aiHint.body,
      DEPLOY.discourage,
      ...USAGE_TIERS.flatMap((tier) => [tier.name, tier.summary]),
    ].join('\n');
    expect(text).toMatch(/只在家里用|同一个 Wi-Fi/);
    expect(text).toMatch(/出门也要用|配一个网址/);
    expect(text).not.toMatch(techWords);
    expect(text).not.toMatch(/一键|零配置|五分钟|几分钟搞定/);
  });

  it('没有绝对化安全承诺', () => {
    const all = JSON.stringify({ HERO, MECHANISM, SERVER_OWNED, DEPLOY, scenarios });
    expect(all).not.toMatch(/绝对安全|完全安全|100% 安全|万无一失/);
  });
});
