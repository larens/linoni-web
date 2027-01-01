// 站点级文案与配置：导航、页脚、首页各区块的措辞都集中在这里。

import { RELEASE } from './downloads';

export const BRAND = {
  name: '灵绒',
  latin: 'Linoni',
  full: '灵绒个人助理',
  logo: '/images/icons/mengqu.svg',
};

export type NavChild = { label: string; to: string };
export type NavItem = { label: string; to: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  {
    label: '场景',
    to: '/scenarios',
    children: [
      { label: '助理的一天', to: '/scenarios' },
      { label: '07:30 · 七点半', to: '/scenarios/morning' },
      { label: '交办 · 先看计划', to: '/scenarios/plan' },
      { label: '动手 · 写操作审批', to: '/scenarios/approve' },
      { label: '等待 · 后台执行', to: '/scenarios/waiting' },
      { label: '它先开口 · 主动跟进', to: '/scenarios/checkin' },
      { label: '收工 · 小结与记忆', to: '/scenarios/review' },
    ],
  },
  { label: '它怎么做到的', to: '/how-it-works' },
  { label: '私有部署', to: '/self-host' },
  { label: '更新日志', to: '/changelog' },
  { label: '帮助', to: '/docs' },
];

export const FOOTER_COLUMNS = [
  {
    title: '场景',
    links: [
      { label: '助理的一天', to: '/scenarios' },
      { label: '七点半', to: '/scenarios/morning' },
      { label: '交办 · 先看计划', to: '/scenarios/plan' },
      { label: '动手 · 写操作审批', to: '/scenarios/approve' },
      { label: '等待 · 后台执行', to: '/scenarios/waiting' },
      { label: '它先开口', to: '/scenarios/checkin' },
    ],
  },
  {
    title: '文档',
    links: [
      { label: '它怎么做到的', to: '/how-it-works' },
      { label: '私有部署', to: '/self-host' },
      { label: '下载', to: '/download' },
      { label: '帮助中心', to: '/docs' },
      { label: '更新日志', to: '/changelog' },
    ],
  },
  {
    title: '关于',
    links: [
      { label: 'GitHub 仓库', to: RELEASE.repo, external: true },
      { label: 'Releases', to: RELEASE.releases, external: true },
      { label: 'MIT 许可', to: `${RELEASE.repo}/blob/main/LICENSE`, external: true },
    ],
  },
];

export const HERO = {
  kicker: '自托管的个人助理',
  title: '说一句目标，它把事办完再回来。',
  subtitle:
    '装在你家一台闲置的电脑上——Mac mini、旧笔记本都行。手机随时找它，日程、任务和记忆都留在那台机器里。',
  footnote: `Android 手机可用 · 免费开源 · v${RELEASE.version}`,
  primaryCta: '下载 Android 版',
  secondaryCta: '看它怎么做到的',
  imageAlt:
    '三张手机界面：与助理的主对话、待批准的执行计划、Today 卡片流',
  imageCaption: '计划卡与 Today 卡片，来自当前版本',
};

export const TIMELINE_INDEX = {
  title: '它会出现在你一天的这些时刻',
  subtitle: '往下滚，或者点一个时刻直接看。',
};

export const MECHANISM = {
  title: '同一个入口，三条路径',
  subtitle:
    '简单问题直接答；复杂的先出计划；会改东西的先问你。批准之前不创建任务，也不消耗额度。',
  cards: [
    {
      id: 'direct',
      title: '直接回答',
      body: '简单问题、低风险的查询，留在对话里直接答，不额外开一件事。',
      not: '不会为了显得忙，把一句话的问答也拆成一堆步骤。',
    },
    {
      id: 'plan',
      title: '只读计划',
      body: '复杂一点的目标先变成计划：几步、同时跑几个、每步花多少额度，都写在卡上等你点头。',
      not: '不会未经批准就创建任务或消耗额度。',
    },
    {
      id: 'approve',
      title: '写操作审批',
      body: '会改东西的动作先生成确认卡，批准绑定在具体那件事上，执行只生效一次。',
      not: '不会自动重试没把握的结果，也不会把挂起说成完成。',
    },
  ],
  boundary: '它不会替你决定哪些东西可以改；也不会把「正在等你」写成「已完成」。',
  cta: '读完整机制',
};

export const SERVER_OWNED = {
  title: '它不是长在云上，是住在你家',
  points: [
    '一台闲着的 Mac mini 或旧笔记本就够',
    '日程、聊天和记忆都存在那台机器里',
    '中间没有一台我们的服务器',
  ],
  closing: '你把它请进门，它就是你家里的一台电器。',
  image: {
    src: '/images/product/architecture.svg',
    alt: '示意图：手机只负责界面与本地缓存，日程、任务和记忆都在你自己那台电脑上',
  },
  linkLabel: '它是怎么跑的',
};

export const DEPLOY = {
  title: '三步，它就住下了',
  steps: [
    { title: '找一台能长期开着的电脑', body: 'Mac mini、旧笔记本、NAS 都行，不用买新的。' },
    { title: '装上 Octop', body: '有图形安装包，跟着向导走，不必敲命令。' },
    { title: '手机装上灵绒，填上那台机器的地址', body: '地址填一次就会被记住，之后打开就能用。' },
  ],
  aiHint: {
    title: '怕麻烦，可以让 AI 助手陪你装',
    body: '把安装说明丢给豆包、CodeBuddy、WorkBuddy 这类助手，让它带你一步步做、帮你读报错；动手和授权还是你。',
  },
  discourage: '不想在家里留一台电脑，或者你用 iPhone，现在不用往下看。',
  primaryCta: '怎么装',
  secondaryCta: '下载 Android 版',
};

export const FINAL_CTA = {
  title: '手机上随时找它，东西一直在家。',
  // 两栏对照：栏内只有标签、标题、说明三行
  columns: [
    {
      id: 'hand',
      label: '在手上',
      title: '一句话就开工',
      body: '不用打开电脑，人在外面也一样。',
    },
    {
      id: 'home',
      label: '在家里',
      title: '本来就在那儿',
      body: '日程、任务和记忆，都在你自己那台机器里。',
    },
  ],
  primaryCta: '下载 Android 版',
  secondaryCta: '怎么装',
  changelogNote: '还在迭代，改动都写在明面上',
};
