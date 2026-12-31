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
  <section id={id} className="border-t border-line pt-8">
    <h2 className="serif text-lead text-ink">{title}</h2>
    {lede && <p className="mt-2 text-b text-ink-2">{lede}</p>}
    <div className="mt-5">{children}</div>
  </section>
);

// 私有部署页：深色首屏（与 B10 同色，高 480，不占满屏），下面回到纸白正文
const SelfHostPage: React.FC = () => (
  <div className="bg-paper">
    <header className="is-night bg-night">
      <div className="shell flex min-h-[480px] flex-col justify-center pb-16 pt-[120px]">
        <p className="text-tag tracking-[0.16em] text-ink-4">私有部署</p>
        <h1 className="serif mt-3 max-w-[760px] text-page text-ink">{selfHostIntro.title}</h1>
        <p className="mt-4 max-w-[640px] text-b text-ink-2">{selfHostIntro.lede}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={selfHostIntro.primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full bg-white text-[#17140F] sm:w-auto"
          >
            {selfHostIntro.primaryCta}
            <ArrowUpRight size={16} />
          </a>
          <a
            href={selfHostIntro.secondaryHref}
            className="btn w-full border border-line bg-transparent text-ink-2 hover:text-ink sm:w-auto"
          >
            {selfHostIntro.secondaryCta}
          </a>
        </div>
      </div>
    </header>

    <div className="pb-24 pt-16">
      <div className="shell grid gap-12 lg:grid-cols-[180px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 grid gap-0.5" aria-label="页面目录">
            {selfHostAnchors.map((anchor) => (
              <a
                key={anchor.id}
                href={`#${anchor.id}`}
                className="block rounded-tag px-2 py-1.5 text-tag text-ink-3 transition-colors hover:bg-paper-2 hover:text-ink"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="grid gap-10">
          <Section id="why" title={whyOwn.title} lede={whyOwn.lede}>
            <ul className="grid gap-5">
              {whyOwn.points.map((point) => (
                <li key={point.title}>
                  <p className="text-b font-medium text-ink">{point.title}</p>
                  <p className="mt-1 text-s text-ink-2">{point.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="machine" title="先选一台机器">
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>机器</th>
                    <th>适不适合</th>
                    <th>要注意什么</th>
                  </tr>
                </thead>
                <tbody>
                  {machineTable.map((row) => (
                    <tr key={row.name}>
                      <td>{row.name}</td>
                      <td>{row.fit}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-s text-ink-2">{machineSpec}</p>
          </Section>

          <Section id="installer" title="装法 A：图形安装包">
            <ol className="grid gap-3">
              {installerSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[28px_1fr] gap-2 text-s text-ink-2">
                  <span className="font-mono text-tag text-ink-4">{index + 1}.</span>
                  <span>
                    <span className="font-medium text-ink">{step.title}</span>
                    <span className="ml-1">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-s text-ink-2">不用敲命令，和装普通软件一样。</p>
            <a
              href={OCTOP.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link mt-3 text-s"
            >
              打开 {OCTOP.name} 官方 Releases
              <ArrowUpRight size={14} />
            </a>
          </Section>

          <Section id="cli" title="装法 B：命令行">
            <ol className="grid gap-6">
              {cliSteps.map((step) => (
                <li key={step.title}>
                  <p className="text-s font-medium text-ink">{step.title}</p>
                  <p className="mt-1 text-s text-ink-2">{step.body}</p>
                  {step.command && <CopyBlock code={step.command} label="终端" />}
                </li>
              ))}
            </ol>
          </Section>

          <Section id="connect" title="让手机连上">
            <div className="grid gap-4 md:grid-cols-2">
              {connectTiers.map((tier) => (
                <div key={tier.id} className="rounded-card bg-paper-2 p-5">
                  <p className="text-b font-medium text-ink">{tier.title}</p>
                  <ol className="mt-2 grid gap-1.5 text-s text-ink-2">
                    {tier.steps.map((step) => (
                      <li key={step}>· {step}</li>
                    ))}
                  </ol>
                  <p className="mt-3 text-tag leading-[1.7] text-ink-3">{tier.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-tag leading-[1.7] text-ink-3">
              地址会自动补 https://、去掉尾部 /，并且必须部署在域名根路径。
            </p>
          </Section>

          <Section id="security" title="安全与权限" lede="数据不经过我们；这台机器的安全，靠我们一起守住。">
            <h3 className="text-b font-medium text-ink">凭据边界</h3>
            <p className="mt-1 text-s text-ink-2">
              手机不保存长期会话真值，也不持有第三方账号凭据；模型密钥只存在那台机器上。
            </p>

            <h3 className="mt-6 text-b font-medium text-ink">权限表</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>权限</th>
                    <th>级别</th>
                    <th>用来做什么</th>
                  </tr>
                </thead>
                <tbody>
                  {permissionRows.map((row) => (
                    <tr key={row.name}>
                      <td>{row.name}</td>
                      <td>{row.level}</td>
                      <td>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 text-b font-medium text-ink">我们不承诺什么</h3>
            <ul className="mt-2 grid gap-2">
              {NOT_PROMISED.map((item) => (
                <li key={item.id} className="rounded-ui bg-paper-2 p-4">
                  <p className="text-s font-medium text-ink">{item.claim}</p>
                  <p className="mt-1 text-tag leading-[1.7] text-ink-2">{item.reality}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-b font-medium text-ink">建议清单</h3>
            <ul className="mt-2 grid gap-1.5 text-s text-ink-2">
              {securityAdvice.map((advice) => (
                <li key={advice}>· {advice}</li>
              ))}
            </ul>
          </Section>

          <Section id="troubleshoot" title="装不上怎么办" lede="先对症状，再看日志。">
            <div className="grid gap-3">
              {troubleshoot.map((item) => (
                <div key={item.symptom} className="rounded-card bg-paper-2 p-5">
                  <p className="text-s font-medium text-ink">{item.symptom}</p>
                  <p className="mt-1.5 text-s text-ink-2">{item.fix}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="advanced" title={advanced.title} lede={advanced.lede}>
            <details className="rounded-card bg-paper-2 p-5">
              <summary className="cursor-pointer text-s font-medium text-ink">
                nginx 片段（已有 nginx / 想复用 80·443 时）
              </summary>
              <p className="mt-2 text-tag leading-[1.7] text-ink-2">{advanced.nginxNote}</p>
              <CopyBlock code={nginxSnippet} language="nginx" label="nginx" />
            </details>

            <details className="mt-3 rounded-card bg-paper-2 p-5">
              <summary className="cursor-pointer text-s font-medium text-ink">
                Router 配置项与默认值
              </summary>
              <div className="mt-3 overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>配置项</th>
                      <th>默认值</th>
                      <th>说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    {advanced.configRows.map((row) => (
                      <tr key={row.key}>
                        <td className="font-mono text-tag">{row.key}</td>
                        <td>{row.value}</td>
                        <td>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            <details className="mt-3 rounded-card bg-paper-2 p-5">
              <summary className="cursor-pointer text-s font-medium text-ink">
                服务端补丁的安装顺序（幂等）
              </summary>
              <p className="mt-2 text-tag leading-[1.7] text-ink-2">{advanced.patchNote}</p>
              <CopyBlock code={advanced.patchOrder.join('\n')} label="server-patches/octop-1.0.2" />
              <p className="mt-3 text-tag leading-[1.7] text-ink-2">{advanced.dockerNote}</p>
            </details>
          </Section>

          <div className="rounded-card bg-paper-2 p-6">
            <p className="text-b text-ink-2">装完回到手机上：打开灵绒，把地址填进去就能用。</p>
            <Link to="/download" className="btn btn-primary mt-4 w-full sm:w-auto">
              去下载 Android 版
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default SelfHostPage;
