import React from 'react';

type ErrorBoundaryState = {
  hasError: boolean;
};

// 最小错误边界：任何渲染异常都落到一个可操作的页面上，而不是白屏。
class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[linoni-web] 渲染出错：', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="mx-auto flex min-h-screen max-w-[720px] flex-col justify-center px-6 py-16">
        <p className="font-mono text-[13px] text-ink-3">出错了</p>
        <h1 className="mt-3 text-[26px] font-bold tracking-tight text-ink">
          这一页没能加载出来
        </h1>
        <p className="mt-3 text-[15px] leading-7 text-ink-2">
          刷新一下通常就好了；如果一直不行，回首页或去帮助中心看看。
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white"
          >
            重新加载
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2"
          >
            回首页
          </a>
          <a
            href="/docs"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2"
          >
            帮助中心
          </a>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
