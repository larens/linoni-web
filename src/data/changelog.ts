// 更新日志数据。首条版本必须等于 RELEASE.version（单测守住）。

import { RELEASE } from './downloads';

export type UpdateItem = {
  version: string;
  date: string;
  era: 'assistant' | 'desktop';
  features: {
    type: 'new' | 'fix' | 'optimize';
    content: string;
  }[];
};

export const ERA_LABEL: Record<UpdateItem['era'], string> = {
  assistant: '个人助理',
  desktop: '桌面端时期',
};

export const changelog: UpdateItem[] = [
  {
    version: `v${RELEASE.version}`,
    date: RELEASE.date,
    era: 'assistant',
    features: [
      { type: 'new', content: '主会话统一入口：复杂目标先生成计划，批准后才创建任务' },
      { type: 'new', content: '任务级审批：写操作绑定动作哈希，执行使用一次性回执' },
      { type: 'new', content: 'Today 把日程、任务、健康与关注动态收束成注意力收件箱' },
      { type: 'new', content: '记忆与总结日记：最近 7 天日记，可按月查看全部' },
      { type: 'new', content: '主动留言支持低频 / 标准 / 高频三档与来源开关' },
      { type: 'optimize', content: '后台执行时前台服务挂进度通知，切后台不被系统回收' },
    ],
  },
  {
    version: 'v3.0.1',
    date: '2026/03/25',
    era: 'desktop',
    features: [
      { type: 'new', content: '新增结构化纯数据同步：SOUL、USER、MEMORY、TOOLS、日记统一序列化上传' },
      { type: 'new', content: '新增增量同步与离线重试：仅同步变更数据，弱网自动恢复' },
      { type: 'new', content: '新增冲突检测与自动保留冲突副本，避免数据覆盖丢失' },
      { type: 'optimize', content: '提升云端拉取兼容性与数据一致性校验，跨设备恢复更稳定' },
    ],
  },
  {
    version: 'v2.1.0',
    date: '2026/03/01',
    era: 'desktop',
    features: [
      { type: 'new', content: '新增云端同步服务，支持多设备数据互通' },
      { type: 'new', content: '新增直接对接 OpenClaw 服务' },
      { type: 'optimize', content: '优化同步链路的重试与错误提示，提升弱网可用性' },
    ],
  },
  {
    version: 'v2.0.0',
    date: '2026/02/28',
    era: 'desktop',
    features: [
      { type: 'new', content: 'Memu 记忆系统核心上线，拥有更长久的记忆' },
      { type: 'new', content: '全面适配深色模式' },
      { type: 'optimize', content: '提升大模型对话的稳定性与响应速度' },
      { type: 'fix', content: '修复部分场景下同步状态显示异常的问题' },
    ],
  },
  {
    version: 'v1.2.0',
    date: '2026/02/25',
    era: 'desktop',
    features: [
      { type: 'new', content: '新增 MBTI 性格分析维度，支持八大动态维度实时调整' },
      { type: 'optimize', content: '优化日记生成逻辑，更准确地捕捉当天情绪' },
      { type: 'fix', content: '修复偶尔无法读取配置文件的问题' },
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026/02/10',
    era: 'desktop',
    features: [
      { type: 'new', content: '新增桌面端打工系统' },
      { type: 'new', content: '新增 macOS 菜单栏常驻模式' },
      { type: 'optimize', content: '大幅降低待机时的内存占用' },
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026/01/01',
    era: 'desktop',
    features: [
      { type: 'new', content: '灵绒陪伴精灵正式发布' },
      { type: 'new', content: '支持 macOS（Intel 与 Apple Silicon）和 Windows 10/11' },
    ],
  },
];

// 首页 B12 只露当前产品线的更新；桌面端时期的历史条目留在 /changelog 里备查
export const recentUpdates = changelog
  .filter((item) => item.era === 'assistant')
  .slice(0, 3);

export const changelogIntro = {
  title: '更新日志',
  lede: '还在迭代，改动都写在明面上。桌面端时期的历史条目保留，只作为记录。',
};
