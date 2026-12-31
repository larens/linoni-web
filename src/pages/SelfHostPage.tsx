import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  advanced,
  cliSteps,
  connectTiers,
  installerSteps,
  machineSpec,
  machineTable,
  nginxSnippet,
  permissionRows,
  securityAdvice,
  selfHostAnchors,
  selfHostIntro,
  troubleshoot,
  whyOwn,
} from '../data/deploy';
import { NOT_PROMISED, OCTOP } from '../data/downloads';
import CopyBlock from '../components/site/CopyBlock';

const Section: React.FC<{
  id: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
}> = ({ id, title, lede, children }) => (
  <section id={id} className="scroll-mt-24 border-t border-line pt-8">
    <h2 className="text-[22px] font-bold tracking-tight text-ink">{title}</h2>
    {lede && <p className="mt-2 text-[15px] leading-7 text-ink-2">{lede}</p>}
    <div className="mt-5">{children}</div>
  </section>
);

const SelfHostPage: React.FC = () => {
  return (
    <div className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <header className="max-w-[720px]">
          <p className="text-[12px] uppercase tracking-[0.16em] text-ink-3">私有部署</p>
          <h1 className="mt-3 text-[30px] font-bold leading-snug tracking-tight text-ink md:text-[40px]">
            {selfHostIntro.title}
          </h1>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">{selfHostIntro.lede}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={selfHostIntro.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#2A2D34]"
            >
              {selfHostIntro.primaryCta}
              <ArrowUpRight size={15} />
            </a>
            <a
              href={selfHostIntro.secondaryHref}
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
            >
              {selfHostIntro.secondaryCta}
            </a>
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[180px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1" aria-label="页面目录">
              {selfHostAnchors.map((anchor) => (
                <a
                  key={anchor.id}
                  href={`#${anchor.id}`}
                  className="block rounded px-2 py-1 text-[13px] text-ink-3 hover:bg-canvas hover:text-ink"
                >
                  {anchor.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="space-y-10">
            <Section id="why" title={whyOwn.title} lede={whyOwn.lede}>
              <ul className="space-y-4">
                {whyOwn.points.map((point) => (
                  <li key={point.title}>
                    <p className="text-[15px] font-medium text-ink">{point.title}</p>
                    <p className="mt-1 text-[14px] leading-7 text-ink-2">{point.body}</p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="machine" title="先选一台机器">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13.5px]">
                  <thead>
                    <tr className="bg-canvas text-left text-[12px] text-ink-3">
                      <th className="border border-line px-3 py-2 font-medium">机器</th>
                      <th className="border border-line px-3 py-2 font-medium">适不适合</th>
                      <th className="border border-line px-3 py-2 font-medium">要注意什么</th>
                    </tr>
                  </thead>
                  <tbody>
                    {machineTable.map((row) => (
                      <tr key={row.name}>
                        <td className="border border-line px-3 py-2 font-medium text-ink">
                          {row.name}
                        </td>
                        <td className="border border-line px-3 py-2 text-ink-2">{row.fit}</td>
                        <td className="border border-line px-3 py-2 text-ink-2">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[14px] leading-7 text-ink-2">{machineSpec}</p>
            </Section>

            <Section id="installer" title="装法 A：图形安装包">
              <ol className="space-y-3">
                {installerSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3 text-[14px] leading-7 text-ink-2">
                    <span className="mt-0.5 font-mono text-[12px] text-ink-3">{index + 1}.</span>
                    <span>
                      <span className="font-medium text-ink">{step.title}</span>
                      <span className="ml-1">{step.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[14px] leading-7 text-ink-2">
                不用敲命令，和装普通软件一样。
              </p>
              <a
                href={OCTOP.releases}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[14px] font-medium text-brand hover:text-brand-dark"
              >
                打开 {OCTOP.name} 官方 Releases
                <ArrowUpRight size={14} />
              </a>
            </Section>

            <Section id="cli" title="装法 B：命令行">
              <ol className="space-y-5">
                {cliSteps.map((step) => (
                  <li key={step.title}>
                    <p className="text-[14px] font-medium text-ink">{step.title}</p>
                    <p className="mt-1 text-[14px] leading-7 text-ink-2">{step.body}</p>
                    {step.command && (
                      <CopyBlock code={step.command} label="终端" />
                    )}
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="connect" title="让手机连上">
              <div className="grid gap-4 md:grid-cols-2">
                {connectTiers.map((tier) => (
                  <div key={tier.id} className="rounded-2xl border border-line p-4">
                    <p className="text-[15px] font-medium text-ink">{tier.title}</p>
                    <ol className="mt-2 space-y-1.5 text-[13.5px] leading-6 text-ink-2">
                      {tier.steps.map((step) => (
                        <li key={step}>· {step}</li>
                      ))}
                    </ol>
                    <p className="mt-3 text-[12px] leading-5 text-ink-3">{tier.note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[13px] leading-6 text-ink-3">
                地址会自动补 https://、去掉尾部 /，并且必须部署在域名根路径。
              </p>
            </Section>

            <Section id="security" title="安全与权限" lede="数据不经过我们；这台机器的安全，靠我们一起守住。">
              <div className="overflow-hidden rounded-2xl border border-line bg-white p-4">
                <img
                  src="/images/product/architecture.svg"
                  alt="数据流向示意：手机只做呈现与采集，会话与记忆都在自己的机器上"
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>

              <h3 className="mt-6 text-[15px] font-medium text-ink">凭据边界</h3>
              <p className="mt-1 text-[14px] leading-7 text-ink-2">
                手机不保存长期会话真值，也不持有第三方账号凭据；模型密钥只存在那台机器上。
              </p>

              <h3 className="mt-6 text-[15px] font-medium text-ink">权限表</h3>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-canvas text-left text-[12px] text-ink-3">
                      <th className="border border-line px-3 py-2 font-medium">权限</th>
                      <th className="border border-line px-3 py-2 font-medium">级别</th>
                      <th className="border border-line px-3 py-2 font-medium">用来做什么</th>
                    </tr>
                  </thead>
                  <tbody>
                    {permissionRows.map((row) => (
                      <tr key={row.name}>
                        <td className="border border-line px-3 py-2 text-ink">{row.name}</td>
                        <td className="border border-line px-3 py-2 text-ink-2">{row.level}</td>
                        <td className="border border-line px-3 py-2 text-ink-2">{row.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="mt-6 text-[15px] font-medium text-ink">我们不承诺什么</h3>
              <ul className="mt-2 space-y-2">
                {NOT_PROMISED.map((item) => (
                  <li key={item.id} className="rounded-xl border border-line p-3">
                    <p className="text-[13.5px] font-medium text-ink">{item.claim}</p>
                    <p className="mt-1 text-[13px] leading-6 text-ink-2">{item.reality}</p>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 text-[15px] font-medium text-ink">建议清单</h3>
              <ul className="mt-2 space-y-1.5 text-[14px] leading-7 text-ink-2">
                {securityAdvice.map((advice) => (
                  <li key={advice}>· {advice}</li>
                ))}
              </ul>
            </Section>

            <Section id="troubleshoot" title="装不上怎么办" lede="先对症状，再看日志。">
              <div className="space-y-3">
                {troubleshoot.map((item) => (
                  <div key={item.symptom} className="rounded-xl border border-line p-4">
                    <p className="text-[14px] font-medium text-ink">{item.symptom}</p>
                    <p className="mt-1.5 text-[13.5px] leading-7 text-ink-2">{item.fix}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="advanced" title={advanced.title} lede={advanced.lede}>
              <details className="rounded-2xl border border-line p-4">
                <summary className="cursor-pointer text-[14px] font-medium text-ink">
                  nginx 片段（已有 nginx / 想复用 80·443 时）
                </summary>
                <p className="mt-2 text-[13px] leading-6 text-ink-2">{advanced.nginxNote}</p>
                <CopyBlock code={nginxSnippet} language="nginx" label="nginx" />
              </details>

              <details className="mt-3 rounded-2xl border border-line p-4">
                <summary className="cursor-pointer text-[14px] font-medium text-ink">
                  Router 配置项与默认值
                </summary>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-[12.5px]">
                    <thead>
                      <tr className="bg-canvas text-left text-[12px] text-ink-3">
                        <th className="border border-line px-3 py-2 font-medium">配置项</th>
                        <th className="border border-line px-3 py-2 font-medium">默认值</th>
                        <th className="border border-line px-3 py-2 font-medium">说明</th>
                      </tr>
                    </thead>
                    <tbody>
                      {advanced.configRows.map((row) => (
                        <tr key={row.key}>
                          <td className="border border-line px-3 py-2 font-mono text-[11.5px] text-ink">
                            {row.key}
                          </td>
                          <td className="border border-line px-3 py-2 text-ink-2">{row.value}</td>
                          <td className="border border-line px-3 py-2 text-ink-2">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>

              <details className="mt-3 rounded-2xl border border-line p-4">
                <summary className="cursor-pointer text-[14px] font-medium text-ink">
                  服务端补丁的安装顺序（幂等）
                </summary>
                <p className="mt-2 text-[13px] leading-6 text-ink-2">{advanced.patchNote}</p>
                <CopyBlock code={advanced.patchOrder.join('\n')} label="server-patches/octop-1.0.2" />
                <p className="mt-3 text-[13px] leading-6 text-ink-2">{advanced.dockerNote}</p>
              </details>
            </Section>

            <div className="rounded-2xl border border-line bg-canvas p-5">
              <p className="text-[14px] leading-7 text-ink-2">
                装完回到手机上：打开灵绒，把地址填进去就能用。
              </p>
              <Link
                to="/download"
                className="mt-3 inline-flex rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white"
              >
                去下载 Android 版
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelfHostPage;
