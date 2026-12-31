// 六个场景的唯一数据源：首页 B2/B3–B8、/scenarios 总览、六个详情页都从这里渲染。

// 摄影：4:5 竖幅，900/1200 两档 + WebP 回退（规范 5.1 / 5.5）
export type ScenarioPhoto = {
  id: 's1' | 's2' | 's3' | 's4' | 's5' | 's6';
  jpg900: string;
  jpg1200: string;
  webp900: string;
  webp1200: string;
  alt: string;
  // 顶部两枚图注胶囊：主图注（92% 白底）+ 补充说明
  caption: [string, string];
  // 占位色，避免图片加载时抖色
  bg: string;
};

// 界面示意卡的六种形态，全部是 DOM 重绘，不用任何产品截图
export type MockId = 'today' | 'plan' | 'approval' | 'running' | 'proactive' | 'diary';

export type Scenario = {
  id: 'morning' | 'plan' | 'approve' | 'waiting' | 'checkin' | 'review';
  order: number;
  time: string;
  line: string;
  title: string;
  goal: string;
  steps: [string, string, string];
  boundary: string;
  photo: ScenarioPhoto;
  mock: MockId;
  cta: string;
  detail: {
    headline: string;
    lede: string;
    paragraphs: string[];
  };
};

export const STEP_LABELS: [string, string, string] = ['收到', '处理', '交付'];

export const scenarios: Scenario[] = [
  {
    id: 'morning',
    order: 1,
    time: '07:30',
    line: '它先替你把今天的顺序排好',
    title: '七点半，今天的顺序已经排好了',
    goal: '出门前想知道今天到底要办什么，别到了公司才发现漏了一件事。',
    steps: [
      '每天早上七点半，它自己去翻你今天的日程、还没确认的任务，还有昨晚的睡眠。',
      '把当天的简报和待办合并成一份晨间清单，按「必做 / 可以帮我起草 / 稍后」排好。',
      '你打开手机，第一屏就是这份清单；每张卡都能点回它原来的来处。',
    ],
    boundary: '它不会在信息还没同步上时假装「今天没事」，会直接告诉你哪一块没拿到。',
    photo: {
      id: 's1',
      jpg900: '/assets/scenes/s1/s1_900x1125.jpg',
      jpg1200: '/assets/scenes/s1/s1_1200x1500.jpg',
      webp900: '/assets/scenes/s1/s1_900x1125.webp',
      webp1200: '/assets/scenes/s1/s1_1200x1500.webp',
      alt: '七点半的餐桌，窗光落在木桌上，一杯咖啡和一本合上的笔记',
      caption: ['07:30 · 早餐桌', '窗光 / 咖啡 / 还没打开的一天'],
      bg: '#E8DFCD',
    },
    mock: 'today',
    cta: '看这个早上怎么开始',
    detail: {
      headline: '你还没醒，它已经在排今天的顺序',
      lede: '晨间清单不是你一边刷牙一边拼出来的，是你睡着的时候它做好的。',
      paragraphs: [
        '它跑在家里那台电脑上。你手机还没开机，它也照做：翻日程、翻还没确认的任务、翻昨晚的睡眠，把同一天早间的几份东西合并成一份清单。',
        '清单不按时间平铺，而是按「必做 / 可以帮我起草 / 稍后」分组。今天已经结束的事收进「今天已结束」，只留档，不再显示下一步。',
        '每张卡都会说明它为什么现在出现，也能点回来源的那段对话。来源过期、待同步或出错时，它会如实说出来，而不是把「没有数据」写成「今天没有变化」。',
      ],
    },
  },
  {
    id: 'plan',
    order: 2,
    time: '交办',
    line: '先看计划，再决定要不要花这份钱',
    title: '交办一件事，先给你看它打算怎么干',
    goal: '我想让它去查、去整理，但不想一上来就把额度花光，还不知道它在忙什么。',
    steps: [
      '你在对话里说一句目标，可以顺手附上文件、图片，或者从别的 App 直接分享过来。',
      '它先给你一张计划卡：拆成几步、每步最多花多少额度、每步最多试几次，全写在上面。',
      '你点批准它才开始；不批准，就一步都不动。',
    ],
    boundary: '它不会先干起来再找你补签，也不会有「已经花掉一半」这种意外。',
    photo: {
      id: 's2',
      jpg900: '/assets/scenes/s2/s2_800x1000.jpg',
      jpg1200: '/assets/scenes/s2/s2_1200x1500.jpg',
      webp900: '/assets/scenes/s2/s2_800x1000.webp',
      webp1200: '/assets/scenes/s2/s2_1200x1500.webp',
      alt: '上午的书桌俯视四十五度：一张手写便签、一支铅笔、一张折起的收据，边上一杯水',
      caption: ['交办 · 书桌', '便签 / 铅笔 / 先看清楚再动手'],
      bg: '#E6E5E0',
    },
    mock: 'plan',
    cta: '看它怎么拆一件事',
    detail: {
      headline: '先看计划，再决定要不要花这份钱',
      lede: '它不是接到一句话就冲出去，而是先把打算写下来给你看。',
      paragraphs: [
        '计划卡上写的是它准备怎么干：分成几个子任务、谁先谁后、同时跑几个、每个子任务最多花多少额度、最多试几次。',
        '你点头之前，它不会创建任务，也不会花掉任何额度。计划可以拒绝、可以取消；批准之前还能把它改派给别的专家。',
        '额度用尽时，它会停下来问你要不要再来一次，还是就此收手；追加的部分不会把它已经花掉的记录清零。',
      ],
    },
  },
  {
    id: 'approve',
    order: 3,
    time: '动手',
    line: '改数据这一步，它一定先问你',
    title: '改数据这一步，它一定会先问你',
    goal: '我要它真把事办完，但不能在我不知道的时候动我的东西。',
    steps: [
      '做到要改东西的那一步——写文件、改日程、发消息——它会停下来。',
      '先给你一张确认卡：要改什么、会影响哪些地方，一条条列清楚。',
      '你点头它才动手，而且只动这一次；断网、重发，都不会变成两次。',
    ],
    boundary: '它不会把「没把握」写成「已完成」，也不会自己偷偷重试。',
    photo: {
      id: 's3',
      jpg900: '/assets/scenes/s3/s3_800x1000.jpg',
      jpg1200: '/assets/scenes/s3/s3_1200x1500.jpg',
      webp900: '/assets/scenes/s3/s3_800x1000.webp',
      webp1200: '/assets/scenes/s3/s3_1200x1500.webp',
      alt: '午后书房侧面：一台银色小主机亮着琥珀色指示灯，旁边是手写便签，前景键盘虚化',
      caption: ['动手 · 书房侧面', '琥珀指示灯 / 便签 / 等你点头'],
      bg: '#DEDCD6',
    },
    mock: 'approval',
    cta: '看它怎么保证只执行一次',
    detail: {
      headline: '它敢动手，是因为决定权一直在你手上',
      lede: '能办事和乱动东西之间，只隔一张确认卡。',
      paragraphs: [
        '凡是会改东西的动作，它都不直接做：先停下来，生成一张确认卡，把动作摘要和影响范围写清楚。',
        '你点批准，这次批准就绑在「具体要做的那件事」上；真正执行时带着一张只能生效一次的凭证，断网重发、重复请求都不会让同一件事做第二次。',
        '结果不确定的时候，它会停下来等你核对，而不是自己重试一遍。多个任务可以同时等你确认，一张卡没点，不会把整条对话卡死。',
      ],
    },
  },
  {
    id: 'waiting',
    order: 4,
    time: '等待',
    line: '关掉屏幕，它还在跑',
    title: '关掉屏幕，它还在跑',
    goal: '我不想守着手机看它转圈，但也想知道它到底有没有在跑。',
    steps: [
      '你批准之后，这件事就进队列了，不用一直盯着。',
      '它在你家里那台电脑上慢慢做，手机锁屏、退出 App 都不影响。',
      '做完的结果回到同一个对话；中途想停，随时可以停。',
    ],
    boundary: '它不会把失败说成完成，也不会把一堆过程日志糊到你面前。',
    photo: {
      id: 's4',
      jpg900: '/assets/scenes/s4/s4_800x1000.jpg',
      jpg1200: '/assets/scenes/s4/s4_1200x1500.jpg',
      webp900: '/assets/scenes/s4/s4_800x1000.webp',
      webp1200: '/assets/scenes/s4/s4_1200x1500.webp',
      alt: '午后，合上的笔记本搁在亚麻沙发扶手上，长窗影落在地面，右半是空的',
      caption: ['等待 · 午后沙发', '长窗影 / 合上的屏幕 / 后台在跑'],
      bg: '#E2DED6',
    },
    mock: 'running',
    cta: '看它怎么把结果送回来',
    detail: {
      headline: '你只需要看结果，过程留在后台',
      lede: '它不是要你守着进度条的东西。',
      paragraphs: [
        '批准之后任务进入队列，执行放在家里那台电脑上；手机关屏、切走、退出，都不会让它停。',
        '回合进行时，通知栏会挂一条进度，让你知道它没被系统掐掉。任务卡上能看到排队、读取分析、整理信息、重试、失败这些状态。',
        '结果以任务卡回到同一个对话，可以接着追问同一位专家；正在跑的回合也能随时中止。失败有明确状态，不会被包装成完成。',
      ],
    },
  },
  {
    id: 'checkin',
    order: 5,
    time: '它先开口',
    line: '它记得，但不烦你',
    title: '有些事不用你记，它会先开口',
    goal: '纪念日、航班、上周没说完的那句话，我不该靠自己的记性。',
    steps: [
      '它盯着几类信号：你在意的人和生活里的事、快到的日子、你关注的消息、还有没聊完的话题。',
      '不是每条都发。它先排优先级，再按「同一件事别老提」的规矩筛一遍。',
      '只挑一句值得打扰你的话；几点能打扰、多久一次、哪些来源可以关，都在手机上由你定。',
    ],
    boundary:
      '健康那部分还在实验阶段，接口一变可能就没了；它也不会把这当成医疗建议。',
    photo: {
      id: 's5',
      jpg900: '/assets/scenes/s5/s5_800x1000.jpg',
      jpg1200: '/assets/scenes/s5/s5_1200x1500.jpg',
      webp900: '/assets/scenes/s5/s5_800x1000.webp',
      webp1200: '/assets/scenes/s5/s5_1200x1500.webp',
      alt: '黄昏的厨房台面，手机屏幕朝下，右后方一只水壶冒着汽，夕照斜进来',
      caption: ['它先开口 · 厨房台面', '夕照 / 水汽 / 只说一句'],
      bg: '#E7CDB2',
    },
    mock: 'proactive',
    cta: '看它都会为什么开口',
    detail: {
      headline: '它记得，但不烦你',
      lede: '主动开口的前提是：它会挑时候，也会被关掉。',
      paragraphs: [
        '它留意的是具体的事：你提过要办的事、快到的日子、你关注的消息后来怎么样了、上周没聊完的那句话。',
        '候选先按优先级排，再看同一来源离上一次开口有多久，重复的会被记下来不再发。关注的消息只用基线之后的新结果，并附上原文链接。',
        '节奏完全在你手上：低频、标准、高频三档，最早最晚的活跃时段，以及每个来源的开关。天气只在雨雪、降温、大风、空气污染或体感明显变化时优先触发。',
        '健康相关的提醒依赖非公开接口，目前标注为实验性，可能随接口调整失效，也不构成医疗建议。',
      ],
    },
  },
  {
    id: 'review',
    order: 6,
    time: '收工',
    line: '把线头收好，明天知道从哪接',
    title: '一天结束，它替你把线头收好',
    goal: '我想知道今天到底推进了什么，明天该从哪里接上。',
    steps: [
      '把今天完成的日程、推进的任务和聊过的事收在一起。',
      '写成一份小结，再加一篇日记：今天做了什么、学到什么、心情怎么样。',
      '日记留最近七天，可以按月翻；每篇都写着是谁写的，能点回当天那段对话。',
    ],
    boundary: '它不会把聊天原样抄一遍，也不会编一件没发生过的事写进日记。',
    photo: {
      id: 's6',
      jpg900: '/assets/scenes/s6/s6_900x1125.jpg',
      jpg1200: '/assets/scenes/s6/s6_1200x1500.jpg',
      webp900: '/assets/scenes/s6/s6_900x1125.webp',
      webp1200: '/assets/scenes/s6/s6_1200x1500.webp',
      alt: '夜里十点四十的客厅一角：一盏台灯亮着，沙发上半杯茶，窗外是深蓝夜色',
      caption: ['22:40 · 客厅一角', '台灯 / 半杯茶 / 收工'],
      bg: '#22303F',
    },
    mock: 'diary',
    cta: '看这一天怎么收口',
    detail: {
      headline: '今天发生过什么，明天从哪儿接上',
      lede: '它不是一篇泛泛的日报，是一份能翻回去的记录。',
      paragraphs: [
        'Today 底部会有一张小结卡：完成的日程、推进的任务与会话、关注或处理过的信息，都归在这里。',
        '日记由当天的会话生成，包含当天摘要、「今天学到的」和情绪标签；默认展示最近七天，也能按月看全部，详情里标着是哪位专家写下的。',
        '它不是把聊天原样复制一遍，只留值得回看的进展、结论和感受。对话太长被压缩时，摘要会写进长期记忆，成为以后可以检索的一部分。',
      ],
    },
  },
];

export const getScenario = (id: string) => scenarios.find((item) => item.id === id);

export const getNextScenario = (id: string) => {
  const index = scenarios.findIndex((item) => item.id === id);
  return index >= 0 && index < scenarios.length - 1 ? scenarios[index + 1] : null;
};
