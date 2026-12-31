import React from 'react';
import type { MockId } from '../../data/scenarios';

// 六张界面示意卡（规范 5.3）：纯展示组件，字段结构与产品一致。
// 全部是 DOM 重绘，不用任何产品截图；尺寸只按规范给的 306 / 13 / 14 / 16 走。

const CardHead: React.FC<{ title: string; date?: string; sub: string }> = ({ title, date, sub }) => (
  <div className="ui-top">
    <div className="flex items-baseline justify-between gap-2">
      <h4 className="text-s font-semibold tracking-[-0.01em] text-ink">{title}</h4>
      {date && (
        <span className="font-mono text-[11px] tracking-[0.03em] text-ink-4">{date}</span>
      )}
    </div>
    <p className="mt-1 text-xs text-ink-3">{sub}</p>
  </div>
);

const Row: React.FC<{ time?: string; children: React.ReactNode }> = ({ time, children }) => (
  <div className="ui-row">
    <span className="pt-0.5 font-mono text-[11px] text-ink-4">{time ?? '—'}</span>
    <span className="text-tag leading-[1.45] text-ink">{children}</span>
  </div>
);

const Source: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="mt-[3px] block text-[10.5px] text-ink-4">{children}</span>
);

const Foot: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="ui-foot">
    <i className="h-1 w-1 rounded-full bg-amber" aria-hidden="true" />
    {children}
  </div>
);

const MiniButton: React.FC<{ children: React.ReactNode; primary?: boolean }> = ({
  children,
  primary = false,
}) => (
  <span
    className={`flex-1 rounded-[9px] border py-1.5 text-center text-[11px] font-medium ${
      primary ? 'border-ink bg-ink text-white' : 'border-line text-ink-2'
    }`}
  >
    {children}
  </span>
);

const CARD_BODY: Record<MockId, React.ReactNode> = {
  today: (
    <>
      <CardHead title="今天" date="12月31日 周三" sub="按「必做 / 可起草 / 稍后」排好了" />
      <div className="ui-body">
        <Row time="09:30">
          <span className="ui-tag bg-brand-soft text-brand-dark">必做</span>
          与供应商对齐报价
          <Source>来自 · 昨天 21:14 的对话</Source>
        </Row>
        <Row>
          <span className="ui-tag bg-[#FDF4E7] text-amber-deep">可起草</span>
          回复王工的邮件
          <Source>来自 · 任务「本周收口」</Source>
        </Row>
        <Row>
          <span className="ui-tag bg-[rgba(28,26,23,0.06)] text-ink-3">稍后</span>
          周五前提交报销单
          <Source>来自 · 日历提醒</Source>
        </Row>
      </div>
      <Foot>昨夜新增 2 条待办 · 睡眠 6 小时 42 分</Foot>
    </>
  ),
  plan: (
    <>
      <CardHead title="计划" date="3 步" sub="先看看要花多少、动哪里" />
      <div className="ui-body">
        <Row time="01">查三家报价</Row>
        <Row time="02">汇总成一张表</Row>
        <Row time="03">发你确认</Row>
        <div className="px-1.5 pb-1 pt-2 text-[10.5px] text-ink-4">预算 ¥420 · 约 2 小时</div>
        <div className="flex gap-2 px-1.5 pt-1">
          <MiniButton primary>这样就行</MiniButton>
          <MiniButton>改一下</MiniButton>
        </div>
      </div>
      <Foot>点头之前不会创建任务，也不花额度</Foot>
    </>
  ),
  approval: (
    <>
      <CardHead title="要动 3 个字段" date="仅这一次" sub="改完你可以 10 分钟内撤回" />
      <div className="ui-body">
        <Row time="日期">
          配送日期 12/28 → 12/31
          <Source>影响 · 本单配送时间</Source>
        </Row>
        <Row time="收货">
          收货人 王 → 王工
          <Source>影响 · 这一单的收件人</Source>
        </Row>
        <Row time="备注">备注（新增）</Row>
        <div className="flex gap-2 px-1.5 pb-1 pt-2">
          <MiniButton>拒绝</MiniButton>
          <MiniButton primary>允许</MiniButton>
        </div>
      </div>
      <Foot>批准一次，只做一次</Foot>
    </>
  ),
  running: (
    <>
      <CardHead title="正在跑 2 / 5" date="进行中" sub="关掉屏幕也不会停" />
      <div className="ui-body">
        <Row time="进行">
          抓取第三家报价
          <Source>已跑 4 分钟 · 预计还要 3 分钟</Source>
        </Row>
        <Row time="排队">汇总表格、发送邮件</Row>
        <Row time="已完成">打开三家官网</Row>
      </div>
      <Foot>断网会从第 2 步续跑</Foot>
    </>
  ),
  proactive: (
    <>
      <CardHead title="现在说，是因为…" date="18:30" sub="周五 18:30 那家店还去不去" />
      <div className="ui-body">
        <Row time="记得">你周二提过一次</Row>
        <Row time="查过">
          它替你查了排队：约 40 分钟
          <Source>来源 · 那家店的排队页面</Source>
        </Row>
        <div className="flex gap-2 px-1.5 pb-1 pt-2">
          <MiniButton primary>帮我取号</MiniButton>
          <MiniButton>先不用了</MiniButton>
        </div>
      </div>
      <Foot>这类消息的频率、时段都能关</Foot>
    </>
  ),
  diary: (
    <>
      <CardHead title="今天的线头" date="12月31日" sub="完成 5 件 · 推进 2 件 · 明天从这接" />
      <div className="px-3.5 py-3">
        <span className="font-mono text-xs tracking-[0.06em] text-ink-4">今天做了什么</span>
        <ul className="mt-2 grid gap-1.5">
          {[
            ['供应商报价', '已对齐到两家，差额 4%'],
            ['报销单', '起草好，等你签'],
            ['生日礼物', '筛到 3 个，还没定'],
          ].map(([title, detail]) => (
            <li key={title} className="grid grid-cols-[14px_1fr] gap-[7px] text-tag leading-[1.5] text-ink-2">
              <span className="mt-0.5 flex h-[13px] w-[13px] items-center justify-center rounded-full border border-[rgba(28,26,23,0.22)]">
                <svg viewBox="0 0 10 10" className="h-2 w-2" aria-hidden="true">
                  <path
                    d="M1.5 5.2l2.2 2.2L8.5 2.6"
                    fill="none"
                    stroke="#2E7D5B"
                    strokeWidth="2.2"
                  />
                </svg>
              </span>
              <span>
                <b className="font-medium text-ink">{title}</b> {detail}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 rounded-[9px] bg-[rgba(201,123,51,0.07)] px-2.5 py-2 text-xs leading-[1.55] text-[#6B4722]">
          今天学到：你更在意「什么时候能用」，不是「参数多好」。
        </div>
        <div className="mt-2.5 flex justify-between gap-2 border-t border-dashed border-[rgba(28,26,23,0.14)] pt-2 text-[10.5px] text-ink-4">
          <span>灵绒 写于 22:40</span>
          <span>点开回到 14:20</span>
        </div>
      </div>
    </>
  ),
};

const MOCK_LABEL: Record<MockId, string> = {
  today: '界面示意：今天的三条待办，按必做、可起草、稍后分组',
  plan: '界面示意：三步计划，含预算与确认按钮',
  approval: '界面示意：写操作确认卡，列出要改的三个字段与影响范围',
  running: '界面示意：任务执行进度，正在跑第二步，后面还有排队的',
  proactive: '界面示意：一条主动消息，说明它为什么现在开口',
  diary: '界面示意：今天的小结与日记，含完成项、今天学到的与署名',
};

type UiCardProps = {
  id: MockId;
  className?: string;
  // 弹层里直接显示终态；页面内由 .scene.is-in 驱动入场
  visible?: boolean;
};

const UiCard: React.FC<UiCardProps> = ({ id, className = '', visible = false }) => (
  <div
    className={`ui-card ${visible ? 'is-visible' : ''} ${className}`}
    role="img"
    aria-label={MOCK_LABEL[id]}
  >
    {CARD_BODY[id]}
  </div>
);

export default UiCard;
