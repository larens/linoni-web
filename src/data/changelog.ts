// 更新日志数据：只保留移动端（Android 客户端）的正式发布，措辞取自 GitHub Releases 原文。
// 首条版本必须等于 RELEASE.version（单测守住）。

import { RELEASE } from './downloads';

export type UpdateItem = {
  version: string;
  date: string;
  /** release 正文里的一句话说明，原文摘录 */
  summary: string;
  /** release 正文里写明服务端要求时，原文摘录成脚注 */
  note?: string;
};

export const changelog: UpdateItem[] = [
  {
    version: `v${RELEASE.version}`,
    date: '2026/12/31',
    summary: '语音对话：支持流式语音回复、自动断句与语音活动检测，降低路由等待时间。',
  },
  {
    version: 'v3.1.1',
    date: '2026/12/14',
    summary: '修复会话历史中助手回复重复显示的问题。',
  },
  {
    version: 'v3.1.0',
    date: '2026/12/12',
    summary: '会话体验与助手状态展示更新，并改进 Today 生活卡片和小米健康同步。',
    note: '小米健康浏览器会话刷新需要同步安装服务端补丁 install_xiaomi_health_cloud.py，并把 OCTOP_XIAOMI_BROWSER_CDP 指向已登录的小米账号 Chromium 调试端口。未配置时仍回退到现有同步凭据。',
  },
  {
    version: 'v3.0.0',
    date: '2026/11/29',
    summary:
      '主会话信息流成为默认入口；任务页按「进行中 / 已暂停 / 已完成 / 产物 / 推荐」组织；会话、Today、任务三个页面统一使用悬浮助手头部。',
    note: '角色 MCP 与压缩记忆需要匹配的服务端补丁：install_router_worker_mcp.py、install_compaction_memory.py、configure_router_roles.py，以及 migration 041。只升级 APK 不会自动启用 Worker 角色工具。',
  },
  {
    version: 'v1.0.0',
    date: '2026/10/25',
    summary: '这是历史 WebView 版本，仅用于保留旧版下载；当前原生客户端请使用最新 Release 中的 Linoni.apk。',
  },
];

// 首页 B12 的更新摘要与 /changelog 同源，取前 3 条
export const recentUpdates = changelog.slice(0, 3);

export const changelogIntro = {
  title: '更新日志',
  lede: '还在迭代，改动都写在明面上。以下按 GitHub Releases 原文整理，只列移动端客户端的正式发布。',
};
