import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

type CopyBlockProps = {
  code: string;
  language?: string;
  label?: string;
};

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
    <div className="mt-3 overflow-hidden rounded-xl border border-line bg-canvas">
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
        <span className="text-[12px] text-ink-3">{label ?? language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 rounded px-1.5 py-0.5 text-[12px] text-ink-3 transition-colors hover:text-ink"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="overflow-x-auto px-3 py-3 text-[12.5px] leading-6 text-ink-2">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CopyBlock;
