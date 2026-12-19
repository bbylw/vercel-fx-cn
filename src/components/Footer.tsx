import { ArrowUpRight } from "lucide-react";
import { FxMark, GithubIcon } from "./Icons";

const DOC_LINKS = [
  { label: "文档首页", href: "https://fx.sh/docs" },
  { label: "安装与登录", href: "https://fx.sh/docs/getting-started/installation" },
  { label: "模型与自定义连接", href: "https://fx.sh/docs/configure-fx/custom-model-connections" },
  { label: "权限与沙箱", href: "https://fx.sh/docs/configure-fx/permissions" },
  { label: "Skills / MCP / subagent", href: "https://fx.sh/docs/capabilities/skills" },
  { label: "subagent 并排工作", href: "https://fx.sh/docs/capabilities/subagents" },
  { label: "上下文压缩", href: "https://fx.sh/docs/using-fx/context-compaction" },
  { label: "libfx 嵌入", href: "https://fx.sh/docs/lib" },
];

const RES_LINKS = [
  { label: "GitHub 仓库", href: "https://github.com/vercel-labs/fx" },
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

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-24 sm:pt-32 lg:px-8">
        <div className="reveal mb-24 text-center">
          <p className="mb-4 font-mono text-xs tracking-widest text-ink-3">
            <span className="text-accent">$</span> fx
          </p>
          <h2 className="mx-auto max-w-2xl text-[32px] font-black leading-tight tracking-tight sm:text-[44px]">
            把 coding agent，
            <br />
            装进你想要的任何地方
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink-2">
            开源、模型无关、单二进制零运行时。一条命令开始，或从源码构建属于你的 fx。
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://fx.sh/docs"
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:scale-[1.02]"
            >
              阅读文档 <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/vercel-labs/fx"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-line-2 bg-surface px-6 py-3.5 text-sm font-medium text-ink-2 transition-all hover:border-accent/40 hover:text-ink"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>

        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <FxMark className="h-8 w-8 text-ink" />
              <span className="text-[15px] font-semibold">fx</span>
            </a>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-ink-3">
              极简、开源、可嵌入的原生 coding agent。
              用 Zig 编写，Apache-2.0 许可，模型无关——本地推理与云端推理皆宜。
            </p>
            <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-ink-3">
              本页为非官方中文介绍，内容基于 fx.sh 文档与上游 README 整理；可能略滞后于最新版本。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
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

          <nav>
            <div className="mb-4 font-mono text-xs tracking-widest text-ink-3">文档</div>
            <ul className="space-y-2.5">
              {DOC_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13.5px] text-ink-2 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <div className="mb-4 font-mono text-xs tracking-widest text-ink-3">资源</div>
            <ul className="space-y-2.5">
              {RES_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13.5px] text-ink-2 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-[12px] text-ink-3 sm:flex-row">
          <span>非官方中文介绍页 · 内容对应上游 v0.0.21 · Vercel Labs 出品</span>
          <span className="font-mono">界面音效来自 cuelume</span>
        </div>
      </div>
    </footer>
  );
}
