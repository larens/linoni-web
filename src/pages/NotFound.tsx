import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="bg-paper pb-24 pt-[120px]">
      <div className="shell">
        <p className="font-mono text-tag text-ink-3">404</p>
        <h1 className="serif mt-3 text-page text-ink">这一页不在了</h1>
        <p className="mt-4 max-w-[34em] text-b text-ink-2">
          可能是地址改了。下面三个地方能接着走。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary w-full sm:w-auto">
            回首页
          </Link>
          <Link to="/download" className="btn btn-ghost w-full sm:w-auto">
            下载
          </Link>
          <Link to="/docs" className="btn btn-ghost w-full sm:w-auto">
            帮助中心
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
