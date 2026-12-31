import React, { useState } from 'react';

// 缺口界面的高保真示意：字段名与产品一致，不自造按钮。图注由 ScreenshotFigure 统一标注「界面示意」。

const Mark: React.FC<{ n: 1 | 2 | 3; className: string }> = ({ n, className }) => (
  <span
    aria-hidden="true"
    className={`absolute z-10 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold leading-none text-white shadow-sm ${className}`}
  >
    {n}
  </span>
);

const Phone: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div
    className={`relative mx-auto w-full max-w-[268px] overflow-hidden rounded-[26px] border border-line bg-white shadow-[0_1px_3px_rgba(16,24,40,0.08)] ${className}`}
  >
    <div className="flex items-center justify-between px-4 pt-2.5 text-[10px] text-ink-3">
      <span>9:41</span>
      <span className="tracking-tight">5G ▮▮</span>
    </div>
    {children}
  </div>
);

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex gap-3 border-t border-line py-2 first:border-t-0">
    <span className="w-16 shrink-0 text-[10px] leading-5 text-ink-3">{label}</span>
    <span className="text-[11px] leading-5 text-ink-2">{children}</span>
  </div>
);

const ApprovalMock: React.FC = () => (
  <Phone>
    <div className="flex items-center justify-between px-4 pb-2 pt-3">
      <span className="text-[13px] font-semibold text-ink">会话</span>
      <span className="text-[10px] text-ink-3">等待你确认 1 项</span>
    </div>

    <div className="space-y-3 px-3 pb-4">
      <div className="ml-auto max-w-[86%] rounded-2xl rounded-br-sm bg-brand-soft px-3 py-2 text-[11px] leading-5 text-ink-2">
        把这份书房整理清单存成文件，下次直接照着做。
      </div>

      <div className="rounded-2xl border border-line bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded bg-[#FDF4E7] px-1.5 py-0.5 text-[10px] font-semibold text-[#B4530A]">
            写操作确认
          </span>
          <span className="text-[10px] text-ink-3">仅这一次</span>
        </div>
        <p className="mb-2 text-[12px] font-semibold leading-5 text-ink">
          把整理清单写入 notes/周末书房整理.md
        </p>
        <div className="rounded-lg bg-canvas px-2 py-1">
          <Row label="动作摘要">
            新建 1 个文件，写入 3 个段落（清空分类 / 归位收纳 / 收拾散乱）
          </Row>
          <Row label="影响范围">notes/ 目录 · 不改动已有文件内容</Row>
          <Row label="来源">会话「周末书房整理」· 5 分钟前</Row>
          <Row label="有效期">本次批准 30 分钟内有效</Row>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            className="flex-1 rounded-lg border border-line py-1.5 text-[11px] font-medium text-ink-2"
          >
            拒绝
          </button>
          <button
            type="button"
            className="flex-1 rounded-lg bg-brand py-1.5 text-[11px] font-medium text-white"
          >
            批准并执行
          </button>
        </div>
        <p className="mt-2 text-[10px] leading-4 text-ink-3">
          批准后带一次性回执，同一件事不会做第二次。
        </p>
      </div>
    </div>
    <Mark n={1} className="left-[9%] top-[46%]" />
    <Mark n={2} className="left-[9%] top-[57%]" />
    <Mark n={3} className="left-[62%] top-[82%]" />
  </Phone>
);

const TaskMock: React.FC = () => (
  <div className="relative grid gap-4 sm:grid-cols-2">
    <div className="self-start rounded-2xl border border-line bg-white p-3 shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
      <div className="mb-2 flex items-center gap-2 text-[10px] text-ink-3">
        <span className="flex h-4 w-4 items-center justify-center rounded bg-brand text-[8px] font-bold text-white">
          灵
        </span>
        Linoni · 现在
      </div>
      <p className="text-[12px] font-semibold leading-5 text-ink">整理书房清单 · 执行中</p>
      <p className="mt-1 text-[11px] leading-5 text-ink-2">
        正在读取资料（第 2 步，预计还有 3 分钟）
      </p>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-line">
        <div className="h-full w-[45%] rounded-full bg-brand" />
      </div>
      <div className="mt-2 flex items-center gap-3 text-[10px] text-ink-3">
        <span>后台运行</span>
        <span>·</span>
        <span>点开查看进度</span>
      </div>
      <Mark n={1} className="right-[8%] top-[38%]" />
    </div>

    <Phone className="max-w-[248px]">
      <div className="flex gap-3 border-b border-line px-4 pb-2 pt-2 text-[10px] text-ink-3">
        <span>进行中</span>
        <span>已暂停</span>
        <span>已完成</span>
        <span className="font-medium text-brand">推荐</span>
      </div>
      <div className="px-3 py-3">
        <div className="rounded-2xl border border-line p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-ink">整理书房清单</span>
            <span className="text-[10px] text-brand">执行中</span>
          </div>
          <ul className="space-y-1.5 text-[10px] leading-4 text-ink-2">
            <li>✓ 排队</li>
            <li className="text-ink">● 正在读取资料</li>
            <li className="text-ink-3">○ 整理信息</li>
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
            <span className="text-[10px] text-ink-3">结果回到主会话</span>
            <span className="rounded border border-line px-2 py-0.5 text-[10px] text-ink-2">
              中止
            </span>
          </div>
        </div>
        <div className="mt-2 rounded-lg bg-canvas px-2 py-1.5 text-[10px] leading-4 text-ink-3">
          上一次运行失败：读取超时，已标为失败，不会当成完成。
        </div>
      </div>
      <Mark n={2} className="left-[14%] top-[62%]" />
      <Mark n={3} className="left-[72%] top-[78%]" />
    </Phone>
  </div>
);

const PROACTIVE_MESSAGES = [
  {
    id: 'life',
    label: '生活关心',
    kicker: '来自上周的会话',
    body: '上周你说周三要去看牙。明天下午三点，出门记得带医保卡，我提前一小时提醒你。',
  },
  {
    id: 'milestone',
    label: '里程碑',
    kicker: '纪念日 · 提前 1 天',
    body: '明天是妈妈生日。你上次说想订那家草莓蛋糕，要不要我今晚提醒你下单？',
  },
  {
    id: 'news',
    label: '关注新闻',
    kicker: '你关注的项目 · 今天 08:10',
    body: '你关注的那个项目发了新版本，主要变化是多模型路由与用量统计。原文链接我放在下面。',
  },
  {
    id: 'followup',
    label: '对话跟进',
    kicker: '三天前没聊完',
    body: '三天前你说要把书房的旧书处理掉，这件事还没开始。要不要排到这个周末？',
  },
];

const ProactiveMock: React.FC = () => {
  const [active, setActive] = useState(PROACTIVE_MESSAGES[0].id);
  const message = PROACTIVE_MESSAGES.find((item) => item.id === active) ?? PROACTIVE_MESSAGES[0];

  return (
    <div className="relative grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)]">
      <div>
        <div className="mb-2 flex flex-wrap gap-1.5">
          {PROACTIVE_MESSAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              aria-pressed={active === item.id}
              className={`rounded-full border px-2.5 py-1 text-[10px] transition-colors ${
                active === item.id
                  ? 'border-brand bg-brand-soft text-brand'
                  : 'border-line bg-white text-ink-3'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <Phone className="max-w-[248px]">
          <div className="flex items-center justify-between px-4 pb-2 pt-2">
            <span className="text-[12px] font-semibold text-ink">主动消息</span>
            <span className="text-[10px] text-ink-3">{message.kicker}</span>
          </div>
          <div className="px-3 pb-4">
            <div className="rounded-2xl rounded-tl-sm bg-canvas px-3 py-2.5">
              <p className="text-[10px] text-ink-3">灵绒</p>
              <p className="mt-1 text-[11px] leading-5 text-ink-2">{message.body}</p>
            </div>
            <div className="mt-3 flex gap-2">
              <span className="rounded-lg border border-line px-2 py-1 text-[10px] text-ink-2">
                好的
              </span>
              <span className="rounded-lg border border-line px-2 py-1 text-[10px] text-ink-2">
                晚点再说
              </span>
              <span className="rounded-lg border border-line px-2 py-1 text-[10px] text-ink-3">
                这类少一点
              </span>
            </div>
          </div>
          <Mark n={1} className="left-[8%] top-[40%]" />
        </Phone>
      </div>

      <div className="relative rounded-2xl border border-line bg-white p-3">
        <p className="mb-2 text-[11px] font-semibold text-ink">主动消息 · 设置</p>
        <p className="text-[10px] text-ink-3">频率</p>
        <div className="mt-1 flex gap-1.5">
          {['低频', '标准', '高频'].map((item, index) => (
            <span
              key={item}
              className={`flex-1 rounded-lg border py-1 text-center text-[10px] ${
                index === 1
                  ? 'border-brand bg-brand-soft text-brand'
                  : 'border-line text-ink-2'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[10px] text-ink-3">活跃时段</p>
        <p className="text-[11px] text-ink-2">08:00 — 22:30</p>
        <p className="mt-3 text-[10px] text-ink-3">来源</p>
        <ul className="mt-1 space-y-1.5">
          {[
            { name: '生活关心', on: true },
            { name: '里程碑', on: true },
            { name: '关注新闻', on: false },
            { name: '项目推进', on: true },
            { name: '日记成长', on: false },
          ].map((item) => (
            <li key={item.name} className="flex items-center justify-between text-[11px] text-ink-2">
              <span>{item.name}</span>
              <span
                className={`relative h-3.5 w-6 rounded-full ${
                  item.on ? 'bg-brand' : 'bg-line'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white ${
                    item.on ? 'left-3' : 'left-0.5'
                  }`}
                />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[10px] leading-4 text-ink-3">
          健康相关提醒仍在实验阶段，可能随接口调整失效。
        </p>
        <Mark n={2} className="right-[16%] top-[17%]" />
        <Mark n={3} className="right-[8%] top-[55%]" />
      </div>
    </div>
  );
};

const ReviewMock: React.FC = () => (
  <div className="mx-auto flex max-w-[268px] flex-col items-center">
    <div className="relative w-full rounded-2xl border border-line bg-white p-3">
      <p className="mb-2 flex items-center justify-between text-[11px] font-semibold text-ink">
        今天的小结
        <span className="text-[10px] font-normal text-ink-3">8 月 12 日</span>
      </p>
      <ul className="space-y-1.5 text-[10px] leading-4 text-ink-2">
        <li>完成的日程 · 3 项（含会前准备）</li>
        <li>推进的任务与会话 · 2 项（书房清单仍在执行中）</li>
        <li>关注并处理的信息 · 4 条</li>
      </ul>
      <Mark n={1} className="left-0 top-[24%] -translate-x-1/2" />
    </div>
    <div className="h-4 w-px bg-line" aria-hidden="true" />
    <div className="relative w-full rounded-2xl border border-line bg-white p-3">
      <p className="mb-1 text-[11px] font-semibold text-ink">日记 · 8 月 12 日</p>
      <p className="text-[10px] leading-4 text-ink-2">
        今天把书房的整理拆成了三步，先清空分类，再按使用频率归位。真正花时间的是取舍，不是收纳。
      </p>
      <p className="mt-2 text-[10px] text-ink-3">今天学到的</p>
      <p className="text-[10px] leading-4 text-ink-2">
        把「要不要留」换成「多久用一次」，决定会快很多。
      </p>
      <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
        <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[9px] text-brand">平静</span>
        <span className="text-[9px] text-ink-3">由 整理专家 Agent 写下</span>
      </div>
      <Mark n={2} className="left-0 top-[56%] -translate-x-1/2" />
      <Mark n={3} className="right-0 top-[86%] translate-x-1/2" />
    </div>
  </div>
);

const ScreenshotMock: React.FC<{ mock: 'approval' | 'task' | 'proactive' | 'review' }> = ({
  mock,
}) => {
  if (mock === 'approval') return <ApprovalMock />;
  if (mock === 'task') return <TaskMock />;
  if (mock === 'proactive') return <ProactiveMock />;
  return <ReviewMock />;
};

export default ScreenshotMock;
