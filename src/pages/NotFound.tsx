import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="bg-white pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-shell px-6">
        <p className="font-mono text-[13px] text-ink-3">404</p>
        <h1 className="mt-3 text-[28px] font-bold tracking-tight text-ink md:text-[34px]">
          这一页不在了
        </h1>
        <p className="mt-3 text-[15px] leading-7 text-ink-2">
          可能是地址改了。下面三个地方能接着走。
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white"
          >
            回首页
          </Link>
          <Link
            to="/download"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2"
          >
            下载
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

export default NotFound;
