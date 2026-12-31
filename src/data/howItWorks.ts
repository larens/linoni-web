// /how-it-works 机制页数据：每节固定「它做什么 / 它不做什么 / 一张图」。

export type MechanismSection = {
  id: string;
  code: string;
  title: string;
  does: string;
  doesNot: string;
  extra?: string;
  image?: { src: string; alt: string; caption: string };
};

export const mechanismSections: MechanismSection[] = [
  {
    id: 'routes',
    code: 'M1',
    title: '三条路径',
    does:
      '简单问题直接回答；复杂只读目标先出计划；有副作用的动作先生成审批卡。三条路径共用同一条主会话。',
    doesNot: '不会未经批准就创建任务或消耗 token。',
    image: {
      src: '/images/product/router-flow.svg',
      alt: '三条路径示意图：直接回答、只读计划、写操作审批',
      caption: '同一个入口，按风险分流。',
    },
  },
  {
    id: 'architecture',
    code: 'M2',
    title: '架构与数据流向',
    does:
      '手机只做呈现、缓存与系统数据采集；会话真值、路由决策、任务执行与 Today 投影都在你自己那台机器的服务端里。',
    doesNot: '手机不保存长期会话真值，也不持有第三方账号凭据。',
    image: {
      src: '/images/product/architecture.svg',
      alt: '架构图：Android 客户端、传输层、Router 控制面、执行层与服务端状态',
      caption: '手机是窗口，真值在服务端。',
    },
  },
  {
    id: 'approval',
    code: 'M3',
    title: '审批与幂等',
    does:
      '任务级审批绑定动作哈希；执行使用一次性回执；结果不确定时停下等待人工核对。多个任务可以同时等待确认。',
    doesNot: '不会自动重试不确定的结果，也不会把挂起伪装成完成。',
    extra: '审批卡与首页 S3 用的是同一套字段：动作摘要、影响范围、批准 / 拒绝。',
  },
  {
    id: 'today',
    code: 'M4',
    title: 'Today 投影',
    does:
      '任务结果、计划进度、关注主题与健康结果由服务端投影进 Today；同一天同类卡片合并成一份晨间简报。',
    doesNot: '同一任务重复运行只更新同一张卡，不会每天堆一张。',
    image: {
      src: '/images/product/today-cards.png',
      alt: 'Today 卡片流：行业信号、阅读周报、健康周报、饮食周报',
      caption: '卡片是投影结果，不是另一套数据。',
    },
  },
  {
    id: 'memory',
    code: 'M5',
    title: '记忆与日记',
    does:
      '服务端画像、结构化记忆（人物 / 项目 / 偏好 / 承诺）、每日总结日记；上下文压缩后的摘要会写入长期记忆。',
    doesNot: '不把整段聊天原样抄进记忆，也不把推测当成你已经确认的事实。',
  },
  {
    id: 'proactive',
    code: 'M6',
    title: '主动与冷却',
    does:
      '七类信号加优先级、来源冷却与去重记录；频率三档、活跃时段、来源开关都能在手机上调整。',
    doesNot: '同一来源不会反复打扰；首次抓取只建基线，不把旧结果当新闻。',
  },
  {
    id: 'connectors',
    code: 'M7',
    title: '连接器与白名单',
    does:
      '按来源逐项授权系统日历、使用时间、通讯录、文件、位置、通知、短信与闹钟；Worker 只拿到白名单内的只读工具。',
    doesNot:
      '拒绝权限后不会显示「已连接」；iOS / Mac 标注规划中，不做假接通；写操作仍回主会话审批。',
  },
  {
    id: 'usage',
    code: 'M8',
    title: '预算与用量',
    does:
      '计划卡展示整单预算；设置页可看跨会话产物与 token 用量，支持今天 / 7 天 / 30 天 / 全部，并按专家与模型拆分。',
    doesNot: '用量是只读视图，手机不缓存全量内容。',
  },
];

export const mechanismIntro = {
  title: '它怎么做到的',
  lede: '场景负责说服，这一页负责验证。每一节都写清它做什么、不做什么——右半边才是重点。',
};
