import { Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  title?: string;
};

export default function CodeBlock({ children, title }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const el = document.querySelector(`[data-code="${title ?? "default"}"]`);
    const text = el?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* 静默降级 */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="group/code relative min-w-0 overflow-hidden rounded-lg border border-line bg-bg-2">
      <div className="flex items-center justify-between border-b border-line/70 px-3.5 py-2">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-3">
          <span className="h-2 w-2 rounded-full bg-line-2" />
          {title ?? "bash"}
        </span>
        <button
          onClick={copy}
          className="flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-ink-3 opacity-0 transition-all hover:text-ink group-hover/code:opacity-100"
          aria-label="复制代码"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" /> 已复制
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> 复制
            </>
          )}
        </button>
      </div>
      <pre
        data-code={title ?? "default"}
        className="overflow-x-auto px-3.5 py-3.5 font-mono text-[12.5px] leading-relaxed text-ink-2"
      >
        {children}
      </pre>
    </div>
  );
}
