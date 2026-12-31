// 全站唯一的版本号与下载信息来源。页面与组件不允许再写死版本号或下载地址。

export const RELEASE = {
  version: '4.0.0',
  date: '2026-12-31',
  license: 'MIT',
  repo: 'https://github.com/larens/linoni-assistant',
  releases: 'https://github.com/larens/linoni-assistant/releases',
  apk: {
    fileName: 'Linoni.apk',
    url: 'https://github.com/larens/linoni-assistant/releases',
    note: '文件大小与 SHA256 以 Releases 页面为准',
  },
};

// Octop 是助理在自己电脑上运行的那部分，由上游开源项目提供安装包。
export const OCTOP = {
  name: 'Octop',
  repo: 'https://github.com/TencentCloud/Octop',
  releases: 'https://github.com/TencentCloud/Octop/releases',
  packages: ['macOS', 'Windows', 'Linux', '飞牛 NAS'],
};

export type DownloadItem = {
  id: 'android' | 'self-host';
  label: string;
  subLabel: string;
  href: string;
  external: boolean;
};

// 导航与各页 CTA 共用的两个入口：下载客户端 / 怎么装
export const DOWNLOADS: DownloadItem[] = [
  {
    id: 'android',
    label: '下载 Android 版',
    subLabel: `APK · v${RELEASE.version}`,
    href: '/download',
    external: false,
  },
  {
    id: 'self-host',
    label: '怎么装',
    subLabel: '先在自己电脑上装好',
    href: '/self-host',
    external: false,
  },
];

// 两档用法：只在家 / 出门也要用。首页 B11 与 /download 共用同一份措辞。
export const USAGE_TIERS = [
  {
    id: 'home',
    name: '只在家里用',
    summary: '同一个 Wi-Fi 就行',
    detail:
      '手机和那台电脑连同一个 Wi-Fi，在 App 的连接页打开「允许明文 HTTP」（默认关闭，为可信内网准备）。',
  },
  {
    id: 'away',
    name: '出门也要用',
    summary: '再给它配一个网址',
    detail:
      '那台机器需要一个 https 网址：公网域名加证书（Octop 内置 Let’s Encrypt 申请），或自签证书加内网穿透。',
  },
];

// 诚实边界：/self-host 与 /download 原样出现，首页 B11 至少出现前两条的意思。
export const NOT_PROMISED = [
  {
    id: 'one-click',
    claim: '「一句话就能装好」',
    reality:
      'Octop 有图形安装包和初始向导，但仍要在一台电脑上完成安装、建管理员、填模型，再让手机连上。',
    wording: '大概十几分钟，第一次要跟着说明走一遍',
  },
  {
    id: 'security',
    claim: '「绝对安全 / 完全安全」',
    reality:
      '数据不经过我们，但安全取决于你的设备、系统更新、密码强度、是否备份、有没有把端口暴露到公网。',
    wording: '数据不经过我们；剩下的取决于你怎么用这台机器',
  },
  {
    id: 'anywhere',
    claim: '「在哪都能用」',
    reality: '同一个 Wi-Fi 下直接可用；在外网使用还要配 https 网址或内网穿透。',
    wording: '在家就能用；要在外面用，得多配一步',
  },
  {
    id: 'ai-install',
    claim: '「AI 助手能替你装完」',
    reality:
      '豆包、CodeBuddy、WorkBuddy 这类助手可以带你做、解释报错，但不能替你在这台机器上授权与确认。',
    wording: '可以让它陪你装，动手的还是你',
  },
  {
    id: 'ios',
    claim: '「iPhone 也能用」',
    reality: '目前只有 Android 客户端，还没有 iOS 客户端。',
    wording: '现在只有 Android',
  },
];

export const REQUIREMENTS = [
  'Android 8.0 及以上',
  '一台装好 Octop 的电脑（同一个 Wi-Fi 就能用；要在外面用，还需要一个 https 网址）',
  '愿意按说明走一遍安装（有图形安装包，不必敲命令）',
];
