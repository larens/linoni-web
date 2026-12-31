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
    <div className="bg-paper pb-24 pt-[120px]">
      <div className="shell">
        <header className="max-w-[760px]">
          <p className="text-tag tracking-[0.16em] text-ink-3">下载</p>
          <h1 className="serif mt-3 text-page text-ink">下载灵绒个人助理</h1>
          <p className="mt-4 text-b text-ink-2">
            它是一个客户端，得先有个家——那台装好助理的电脑。
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 rounded-card bg-paper-2 px-6 py-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs tracking-[0.08em] text-ink-3">版本</dt>
              <dd className="mt-1 font-mono text-b text-ink">v{RELEASE.version}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.08em] text-ink-3">更新时间</dt>
              <dd className="mt-1 text-b text-ink">{RELEASE.date}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.08em] text-ink-3">许可</dt>
              <dd className="mt-1 text-b text-ink">{RELEASE.license}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.08em] text-ink-3">校验</dt>
              <dd className="mt-1 text-b text-ink">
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
        <section data-reveal className="mt-12 rounded-card bg-white p-6 shadow-sh1 md:p-8">
          <h2 className="serif reveal text-lead text-ink">在你点下载之前</h2>
          <div className="reveal mt-6 grid gap-3 md:grid-cols-2">
            {USAGE_TIERS.map((tier) => (
              <div key={tier.id} className="rounded-ui bg-paper-2 p-5">
                <p className="text-b font-medium text-ink">{tier.name}</p>
                <p className="mt-1 text-s text-ink-2">{tier.detail}</p>
              </div>
            ))}
          </div>
          <ul className="reveal mt-5 grid gap-1.5 text-s text-ink-2">
            {REQUIREMENTS.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
          <div className="reveal mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={RELEASE.apk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full sm:w-auto"
            >
              <Download size={16} />
              去 Releases 拿 APK（Android）
            </a>
            <Link to="/self-host" className="btn btn-ghost w-full sm:w-auto">
              我还没装那台电脑
            </Link>
          </div>
          <p className="reveal mt-4 text-tag text-ink-3">{RELEASE.apk.note}</p>
        </section>

        <section data-reveal className="mt-14 border-t border-line pt-8">
          <h2 className="serif reveal text-d2 text-ink">平台</h2>
          <div className="reveal mt-6 overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>平台</th>
                  <th>状态</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Android</td>
                  <td>可用（8.0 及以上）</td>
                  <td>APK 从 GitHub Releases 获取，这是唯一来源。</td>
                </tr>
                <tr>
                  <td>iOS</td>
                  <td>暂无客户端</td>
                  <td>还没有 iOS 版本；有了会写在这里。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section data-reveal className="mt-14 border-t border-line pt-8">
          <h2 className="serif reveal text-d2 text-ink">安装四步</h2>
          <ol className="steps reveal">
            {installSteps.map((step, index) => (
              <li key={step}>
                <span className="lab">{index + 1}.</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section data-reveal className="mt-14 border-t border-line pt-8">
          <h2 className="serif reveal text-d2 text-ink">第一次连接失败怎么办</h2>
          <div className="reveal mt-6 grid gap-4 md:grid-cols-2">
            {failures.map((item) => (
              <div key={item.symptom} className="rounded-card bg-paper-2 p-6">
                <p className="text-b font-medium text-ink">{item.symptom}</p>
                <p className="mt-1.5 text-s text-ink-2">{item.fix}</p>
              </div>
            ))}
          </div>
        </section>

        <section data-reveal className="mt-14 border-t border-line pt-8">
          <h2 className="serif reveal text-d2 text-ink">来源与校验</h2>
          <p className="reveal mt-5 max-w-[46em] text-b text-ink-2">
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
          <p className="reveal mt-2 max-w-[46em] text-b text-ink-2">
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

          <div className="reveal mt-10">
            <h3 className="serif text-lead text-ink">我们不承诺什么</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {safety.map((item) => (
                <div key={item.id} className="rounded-card bg-paper-2 p-6">
                  <p className="text-b font-medium text-ink">{item.claim}</p>
                  <p className="mt-1.5 text-s text-ink-2">{item.reality}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row">
          <Link to="/changelog" className="btn btn-ghost w-full sm:w-auto">
            更新日志
          </Link>
          <Link to="/docs" className="btn btn-ghost w-full sm:w-auto">
            帮助中心
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DownloadPage;
