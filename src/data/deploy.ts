// /self-host 页面数据：为什么放在自己家、选机器、两种装法、连手机、安全、排查、进阶。

import { OCTOP } from './downloads';

export const selfHostIntro = {
  title: '把它装到你自己的机器上',
  lede: '第一次大概十几分钟，跟着说明走一遍就好。',
  primaryCta: '下载图形安装包',
  secondaryCta: '用命令行装',
  primaryHref: OCTOP.releases,
  secondaryHref: '#cli',
};

export const selfHostAnchors = [
  { id: 'why', label: '为什么放在自己家' },
  { id: 'machine', label: '选一台机器' },
  { id: 'installer', label: '图形安装包' },
  { id: 'cli', label: '命令行' },
  { id: 'connect', label: '让手机连上' },
  { id: 'security', label: '安全与权限' },
  { id: 'troubleshoot', label: '装不上怎么办' },
  { id: 'advanced', label: '进阶' },
];

export const whyOwn = {
  title: '为什么放在自己家',
  lede: '东西都在你那台机器上：能备份、能搬走、想停就停。',
  points: [
    {
      title: '日程、对话和记忆都在那台机器里',
      body: '手机只是窗口。换手机、重装 App，这些记录还在原处。',
    },
    {
      title: '可以备份，也可以搬走',
      body: '默认数据库就在 ~/.octop/ 下，拷走这个目录就是一份完整备份。',
    },
    {
      title: '想停就停',
      body: '停掉那台机器上的服务，助理就不再工作——不需要谁批准。',
    },
  ],
};

export const machineTable = [
  {
    name: 'Mac mini',
    fit: '最省心',
    note: '功耗低、常年开着不吵，图形安装包直接双击安装。',
  },
  {
    name: '旧笔记本',
    fit: '够用',
    note: '合盖休眠会中断任务，记得在电源设置里改成不休眠。',
  },
  {
    name: 'NAS',
    fit: '看型号',
    note: '有 Docker 或官方 NAS 安装包的型号可以直接装；ARM 小机器注意内存。',
  },
  {
    name: '常开的台式机',
    fit: '够用',
    note: '性能富余，但要注意别把端口直接暴露到公网。',
  },
];

export const machineSpec =
  '官方口径是「普通多核 CPU + 数 GB 内存，磁盘放得下数据库与文件」。不需要买新机器，家里闲着的就行。';

export const installerSteps = [
  { title: '下载对应平台的安装包', body: `到 ${OCTOP.name} 官方 Releases 选 macOS / Windows / Linux 版本。` },
  { title: '安装并打开', body: '和装普通软件一样，双击、下一步。' },
  { title: '按向导建管理员与密码', body: '这一步决定谁能登录这台机器上的助理。' },
  { title: '填模型服务商', body: '填你自己的模型服务商与密钥；密钥只存在这台机器上。' },
  { title: '打开本机地址看到控制台', body: '能看到控制台，说明服务已经跑起来了。' },
];

export const cliSteps = [
  {
    title: '安装 Octop',
    body: '从官方 Releases 下载安装包，或按官方文档用一行安装脚本；两条路装出来的是同一个东西。',
    command: null,
  },
  { title: '初始化', body: '交互式向导会建数据库、建管理员。', command: 'octop init' },
  { title: '跑起来', body: '前台运行，先确认能看到控制台。', command: 'octop run' },
  {
    title: '注册成系统服务（可选）',
    body: '注册后开机自启，关掉终端也不会停。',
    command: 'octop service start',
  },
];

export const nginxSnippet = `map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

location / {
    proxy_pass http://127.0.0.1:8088;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection $connection_upgrade;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 3600s;
    proxy_send_timeout 3600s;
    client_max_body_size 512m;
}`;

export const connectTiers = [
  {
    id: 'home',
    title: '只在家',
    steps: [
      '手机和那台电脑连同一个 Wi-Fi。',
      '在 App 连接页填那台机器的内网地址（例如 http://192.168.1.10:8088）。',
      '为可信内网打开「允许明文 HTTP」——默认关闭，只对内网打开。',
    ],
    note: '这条路径最容易跑通，先用它。',
  },
  {
    id: 'away',
    title: '出门也要',
    steps: [
      '给那台机器配一个 https 网址：公网域名 + 证书（Octop 内置 Let’s Encrypt 申请），或自签证书 + 内网穿透。',
      '在 App 里填这个网址。',
      '地址会自动补 https://、去掉尾部 /，并且必须部署在域名根路径。',
    ],
    note: '先在家里跑通，再考虑要不要在外面用。',
  },
];

export const permissionRows = [
  { name: '通知', level: '必需', why: '长任务进度与主动留言都靠它。' },
  { name: '网络', level: '必需', why: '手机要和那台机器保持连接。' },
  { name: '安装未知来源应用', level: '特殊权限', why: '从 GitHub Releases 装 APK 时需要，装完可关。' },
  { name: '系统日历', level: '可选', why: '只读，用来生成今天的日程卡。' },
  { name: '使用时间', level: '可选', why: '用于判断你现在是不是方便被打扰。' },
  { name: '通讯录', level: '可选', why: '让「给谁打电话、谁过生日」这类事能对上人。' },
  { name: '文件', level: '可选', why: '分享文件给助理、或让它产出文件时用。' },
  { name: '位置', level: '可选', why: '天气与出行提醒用得到。' },
  { name: '短信', level: '可选', why: '把验证码一类信息交给你授权的任务。' },
  { name: '闹钟', level: '可选', why: '提醒类任务落到系统闹钟上。' },
  { name: '相机', level: '可选', why: '拍一张照片直接交给它，或长按图标拍照。' },
  { name: '麦克风', level: '可选', why: '语音通话与语音输入。' },
];

export const securityAdvice = [
  '打开系统自动更新，别长期不更新。',
  '不要把端口直接暴露到公网，需要外网就配 https 网址或内网穿透。',
  `定期备份 ~/.octop/ 目录，那是数据库与文件所在的地方。`,
  '为管理员设一个足够长的密码，别复用别的站点的密码。',
];

export const troubleshoot = [
  {
    symptom: '手机提示找不到那台机器的地址',
    fix: '先确认两台设备连的是同一个 Wi-Fi；再在电脑浏览器打开那台机器的地址，看控制台是否正常。内网地址要用电脑的内网 IP，不是 127.0.0.1。',
  },
  {
    symptom: '浏览器提示证书不受信任',
    fix: '自签证书需要在这台设备上手动信任一次；用 Let’s Encrypt 的域名证书则检查域名是否指向当前机器、80 端口是否可达。',
  },
  {
    symptom: '端口被别的程序占用',
    fix: '换一个端口，或在系统里找出占用该端口的程序先停掉。改端口后记得同步修改手机里填的地址。',
  },
  {
    symptom: '填了子路径（例如 https://example.com/octop）连不上',
    fix: '助理必须部署在域名根路径，不支持子路径。改成 https://example.com 这种形式再试。',
  },
];

export const advanced = {
  title: '进阶',
  lede: '给愿意折腾的人：nginx、配置项、补丁顺序都在这里。普通用户读完上一节就可以装完。',
  nginxNote:
    '不装 nginx 也能用（Octop 自己监听端口、可自签或内置申请证书）。只有当你已有 nginx、或想复用 80 / 443 时，才需要下面这段。必须放过 WebSocket Upgrade 并关闭 SSE 缓冲，否则流式输出会卡住后一次性刷出。',
  configRows: [
    { key: 'Agent conversation_mode', value: 'craft', note: '不是 craft 就只能问答，不能真实调用工具。' },
    { key: 'router.butler.mode', value: 'off', note: '管家调度默认关闭；auto 与 assist 目前行为一致，自动批准未开放。' },
    { key: 'router.butler.agent_id', value: '空', note: '不填则管家策略完全不生效。' },
    { key: 'router.butler.experts', value: '空', note: '角色到专家的映射，例如 {"research":"agent-research-01"}。' },
    { key: 'Worker 派发 / 预算 enforce / 真实写操作', value: '默认关闭', note: '按 Agent 灰度验证后再开启，别一次全开。' },
    { key: 'proactive.muted_keywords', value: '空', note: '逗号分隔关键词，候选生成前先过滤这些内容。' },
  ],
  patchOrder: [
    'install_router_phase0.py',
    'install_router_phase3.py',
    'install_router_phase35.py',
    'install_router_phase4.py',
    'install_butler_dispatch.py',
    'install_router_worker_mcp.py',
    'install_compaction_memory.py',
    'configure_router_roles.py',
    'install_proactive_tuning.py（可选，主动关怀质量与来源扩展）',
  ],
  patchNote:
    'Router 主会话、计划、任务审批与管家调度需要按顺序安装这些服务端补丁脚本；脚本是幂等的，重复执行不会叠加副作用。',
  dockerNote: '仓库另有 Dockerfile 与 NAS 部署入口，愿意用容器的话可以直接照 README 里的说明来。',
};
