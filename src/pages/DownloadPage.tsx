import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { NOT_PROMISED, OCTOP, RELEASE, REQUIREMENTS, USAGE_TIERS } from '../data/downloads';

const installSteps = [
  '下载 APK 并安装；首次安装可能需要在系统里允许「安装未知来源应用」。',
  '打开 App，填入那台机器的地址（会自动补 https://、去掉尾部 /，必须根路径）。',
  '连接并登录，登录态与地址会被记住。',
  '从底部的会话 / Today / 任务 / 记忆开始使用。',
];

const failures = [
  {
    symptom: '手机找不到那台机器的地址',
    fix: '确认两台设备连同一个 Wi-Fi；用电脑的内网 IP，不是 127.0.0.1。',
  },
  {
    symptom: '浏览器提示证书不受信任',
    fix: '自签证书需要在这台设备上信任一次；域名证书则检查域名是否指向当前机器。',
  },
  {
    symptom: '端口被别的程序占用',
    fix: '换端口，或先停掉占用该端口的程序；改完同步修改手机里的地址。',
  },
  {
    symptom: '填了子路径（例如 /octop）',
    fix: '必须部署在域名根路径，改成 https://example.com 这种形式。',
  },
];

const DownloadPage: React.FC = () => {
  const safety = NOT_PROMISED.filter((item) => item.id === 'security' || item.id === 'anywhere');

  return (
    <div className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <header className="max-w-[760px]">
          <p className="text-[12px] uppercase tracking-[0.16em] text-ink-3">下载</p>
          <h1 className="mt-3 text-[30px] font-bold leading-snug tracking-tight text-ink md:text-[40px]">
            下载灵绒个人助理
          </h1>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">
            它是一个客户端，得先有个家——那台装好助理的电脑。
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-canvas px-5 py-4 text-[13px] sm:grid-cols-4">
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-ink-3">版本</dt>
              <dd className="mt-0.5 font-mono text-ink">v{RELEASE.version}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-ink-3">更新时间</dt>
              <dd className="mt-0.5 text-ink">{RELEASE.date}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-ink-3">许可</dt>
              <dd className="mt-0.5 text-ink">{RELEASE.license}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-ink-3">校验</dt>
              <dd className="mt-0.5 text-ink">
                <a
                  href={RELEASE.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:text-brand-dark"
                >
                  见 Releases
                </a>
              </dd>
            </div>
          </dl>
        </header>

        {/* 前置条件：必须在下载按钮之前 */}
        <section className="mt-12 rounded-2xl border border-line p-6">
          <h2 className="text-[20px] font-bold tracking-tight text-ink">在你点下载之前</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {USAGE_TIERS.map((tier) => (
              <div key={tier.id} className="rounded-xl bg-canvas p-4">
                <p className="text-[14px] font-medium text-ink">{tier.name}</p>
                <p className="mt-1 text-[13px] leading-6 text-ink-2">{tier.detail}</p>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-1.5 text-[14px] leading-7 text-ink-2">
            {REQUIREMENTS.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={RELEASE.apk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#2A2D34]"
            >
              <Download size={16} />
              去 Releases 拿 APK（Android）
            </a>
            <Link
              to="/self-host"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
            >
              我还没装那台电脑
            </Link>
          </div>
          <p className="mt-3 text-[12px] text-ink-3">{RELEASE.apk.note}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-[20px] font-bold tracking-tight text-ink">平台</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-[13.5px]">
              <thead>
                <tr className="bg-canvas text-left text-[12px] text-ink-3">
                  <th className="border border-line px-3 py-2 font-medium">平台</th>
                  <th className="border border-line px-3 py-2 font-medium">状态</th>
                  <th className="border border-line px-3 py-2 font-medium">说明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-line px-3 py-2 font-medium text-ink">Android</td>
                  <td className="border border-line px-3 py-2 text-ink-2">可用（8.0 及以上）</td>
                  <td className="border border-line px-3 py-2 text-ink-2">
                    APK 从 GitHub Releases 获取，这是唯一来源。
                  </td>
                </tr>
                <tr>
                  <td className="border border-line px-3 py-2 font-medium text-ink">iOS</td>
                  <td className="border border-line px-3 py-2 text-ink-2">暂无客户端</td>
                  <td className="border border-line px-3 py-2 text-ink-2">
                    还没有 iOS 版本；有了会写在这里。
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-[20px] font-bold tracking-tight text-ink">安装四步</h2>
          <ol className="mt-4 space-y-2.5">
            {installSteps.map((step, index) => (
              <li key={step} className="flex gap-3 text-[14px] leading-7 text-ink-2">
                <span className="font-mono text-[12px] text-ink-3">{index + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-[20px] font-bold tracking-tight text-ink">第一次连接失败怎么办</h2>
          <div className="mt-4 space-y-3">
            {failures.map((item) => (
              <div key={item.symptom} className="rounded-xl border border-line p-4">
                <p className="text-[14px] font-medium text-ink">{item.symptom}</p>
                <p className="mt-1 text-[13.5px] leading-7 text-ink-2">{item.fix}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-[20px] font-bold tracking-tight text-ink">来源与校验</h2>
          <p className="mt-3 text-[14px] leading-7 text-ink-2">
            GitHub Releases 是唯一来源；仓库地址是{' '}
            <a
              href={RELEASE.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:text-brand-dark"
            >
              larens/linoni-assistant
            </a>
            。如果你从别处拿到安装包，请回到 Release 页面核对校验值是否一致。
          </p>
          <p className="mt-2 text-[14px] leading-7 text-ink-2">
            装助理的那台电脑上的 Octop 安装包来自{' '}
            <a
              href={OCTOP.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-brand hover:text-brand-dark"
            >
              {OCTOP.name} 官方 Releases
              <ArrowUpRight size={13} />
            </a>
            ，支持 {OCTOP.packages.join(' / ')}。
          </p>

          <div className="mt-6">
            <h3 className="text-[15px] font-medium text-ink">我们不承诺什么</h3>
            <div className="mt-2 space-y-2">
              {safety.map((item) => (
                <div key={item.id} className="rounded-xl bg-canvas p-4">
                  <p className="text-[13.5px] font-medium text-ink">{item.claim}</p>
                  <p className="mt-1 text-[13px] leading-6 text-ink-2">{item.reality}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row">
          <Link
            to="/changelog"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2"
          >
            更新日志
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2"
          >
            帮助中心
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DownloadPage;
