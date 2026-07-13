import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'javascript'
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative glass-panel bg-[#09090b] rounded-2xl border border-white/5 overflow-hidden my-4">
      <div className="flex items-center justify-between px-4 py-2 bg-white/[0.02] border-b border-white/5">
        <span className="text-xs text-apple-gray font-medium font-mono">{language}</span>
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-lg text-apple-gray hover:text-white hover:bg-white/5 transition-all"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-emerald-400">
        <code>{code}</code>
      </pre>
    </div>
  );
};
export default CodeBlock;
