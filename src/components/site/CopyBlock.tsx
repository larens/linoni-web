import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

type CopyBlockProps = {
  code: string;
  language?: string;
  label?: string;
};

// 代码块沿用深色底（规范 5.4 的代码样式），13px、可横向滚动不撑破容器
const CopyBlock: React.FC<CopyBlockProps> = ({ code, language = 'bash', label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-block mt-3 p-0">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-2">
        <span className="text-tag text-ink-4">{label ?? language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-tag px-1.5 py-0.5 text-tag text-ink-4 transition-colors hover:text-ink"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="overflow-x-auto px-5 py-4">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CopyBlock;
