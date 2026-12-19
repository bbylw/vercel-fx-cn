import { useState } from "react";
import { Check, Copy, TerminalSquare } from "lucide-react";
import Terminal from "./Terminal";

const STATS = [
  { value: "2 ms", label: "基准命令上限（CI 强制）" },
  { value: "85%", label: "macOS 读 100 个文件少用内存" },
  { value: "30×", label: "Linux 上更快重开 /resume" },
  { value: "Zig", label: "单二进制零依赖" },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("curl -fsSL https://fx.sh/setup.sh | bash");
    } catch {
      /* clipboard 不可用时静默降级 */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="bg-grid mask-fade-y pointer-events-none absolute inset-0" />
      <div className="glow-accent pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2" />
      <div className="glow-violet pointer-events-none absolute -right-40 top-64 h-[420px] w-[420px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-28">
        <div className="reveal">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1.5 pl-1.5 pr-4 text-xs text-ink-2">
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent">
              v0.0.21
            </span>
            <span className="h-3 w-px bg-line-2" />
            <span>Vercel Labs · Apache-2.0</span>
            <span className="h-3 w-px bg-line-2" />
            <span className="text-ink-3">实验性</span>
          </div>

          <h1 className="text-[38px] font-black leading-[1.12] tracking-tight sm:text-[52px] lg:text-[58px]">
            极简到骨子里的
            <br />
            <span className="text-gradient-accent">原生 coding agent</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-2 sm:text-base">
            fx 是用 Zig 编写的极简原生 coding agent：一个二进制，没有运行时。它的输出形态更像一只
            <span className="text-ink"> Unix shell</span>，而不是「终端里的 IDE」——
            对话留在 scrollback 里，可滚动、可搜索、可复制。
            可登录 Vercel AI Gateway、Google AI Ultra 套餐或 Gemini API 密钥、ChatGPT / Grok 订阅，也可接你自己的 OpenAI 兼容端点。
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={copy}
              className="group flex items-center justify-between gap-4 rounded-xl border border-line-2 bg-surface px-4 py-3.5 font-mono text-[13px] text-ink-2 transition-all hover:border-accent/40 hover:text-ink sm:min-w-[380px]"
            >
              <span className="flex items-center gap-3">
                <TerminalSquare className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  <span className="text-ink-3">$</span>{" "}
                  curl -fsSL https://fx.sh/setup.sh | bash
                </span>
              </span>
              {copied ? (
                <Check className="h-4 w-4 shrink-0 text-accent" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink-2" />
              )}
            </button>
            <a
              href="#quickstart"
              className="btn-primary rounded-xl bg-accent px-6 py-3.5 text-center text-sm font-semibold text-bg transition-transform hover:scale-[1.02]"
            >
              三分钟上手 →
            </a>
          </div>

          <p className="mt-4 font-mono text-xs text-ink-3">
            {copied ? "已复制到剪贴板 ✓" : "点击复制安装命令 · 支持 macOS 与 Linux（x86_64 / arm64）"}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-xl font-semibold text-accent sm:text-[22px]">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-ink-3">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal lg:pl-4" style={{ ["--reveal-delay" as string]: "150ms" }}>
          <Terminal />
        </div>
      </div>
    </section>
  );
}
