import { ArrowUpRight } from "lucide-react";
import { FxMark, GithubIcon } from "./Icons";

const RES_LINKS = [
  { label: "GitHub", href: "https://github.com/vercel-labs/fx" },
  { label: "更新日志", href: "https://fx.sh/changelog" },
  { label: "示例（Node.js / 浏览器 / Next.js / Nuxt）", href: "https://github.com/vercel-labs/fx/tree/main/examples" },
  { label: "libfx（npm）", href: "https://www.npmjs.com/package/libfx" },
  { label: "文档给 agent 读（llms.txt）", href: "https://fx.sh/llms.txt" },
  { label: "反馈与安全披露", href: "https://fx.sh/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="glow-accent pointer-events-none absolute -bottom-56 left-1/2 h-[480px] w-[860px] -translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-16 sm:pb-10 sm:pt-32 lg:px-8">
        <div className="reveal mb-14 text-center sm:mb-24">
          <p className="mb-4 font-mono text-xs tracking-widest text-ink-3">
            <span className="text-accent">$</span> fx
          </p>
          <h2 className="mx-auto max-w-2xl text-[28px] font-black leading-tight tracking-tight sm:text-[44px]">
            把 coding agent，
            <br />
            装进你想要的任何地方
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink-2">
            开源、模型无关、单二进制零运行时。一条命令开始，或从源码构建属于你的 fx。
          </p>
          <div className="mx-auto mt-7 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center">
            <a
              href="https://fx.sh/docs"
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:scale-[1.02]"
            >
              阅读文档 <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/vercel-labs/fx"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-line-2 bg-surface px-6 py-3.5 text-sm font-medium text-ink-2 transition-all hover:border-accent/40 hover:text-ink"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>

        <div className="grid gap-8 border-t border-line pt-9 sm:gap-10 sm:pt-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <FxMark className="h-8 w-8 text-ink" />
              <span className="text-[15px] font-semibold">fx</span>
            </a>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-ink-3 sm:mt-4">
              极简、开源、可嵌入的原生 coding agent。
              用 Zig 编写，Apache-2.0 许可，模型无关——本地推理与云端推理皆宜。
            </p>
            <p className="mt-2.5 max-w-sm text-[12.5px] leading-relaxed text-ink-3 sm:mt-3">
              本页为非官方中文介绍，内容基于 fx.sh 文档与上游 README 整理；可能略滞后于最新版本。
            </p>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              {["Apache-2.0", "Zig 0.17+", "libfx on npm", "实验性 · 风险自负"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink-3"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <nav className="min-w-0">
            <div className="mb-2.5 border-b border-line pb-2 font-mono text-[11px] tracking-widest text-ink-3 sm:mb-3 sm:pb-0 sm:border-0">
              资源
            </div>
            <ul className="grid gap-x-6 gap-y-0.5 sm:grid-cols-2 sm:gap-y-2 lg:grid-cols-1">
              {RES_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block py-1.5 text-[13px] leading-snug text-ink-2 transition-colors hover:text-accent sm:py-0 sm:text-[13.5px] sm:leading-normal"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 text-center sm:mt-12">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11.5px] text-ink-2 transition-colors hover:border-accent/40 hover:text-accent md:hidden"
          >
            回到顶部 ↑
          </a>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-1.5 border-t border-line pt-5 text-center text-[11.5px] leading-relaxed text-ink-3 sm:mt-8 sm:flex-row sm:gap-3 sm:pt-6 sm:text-left sm:text-[12px]">
          <span>非官方中文介绍页 · 内容对应上游 v0.0.21 · Vercel Labs 出品</span>
          <span className="font-mono">界面音效来自 cuelume</span>
        </div>
      </div>
    </footer>
  );
}
