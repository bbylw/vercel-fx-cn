import { ArrowRight, FileCode2, MonitorSmartphone, SquareTerminal } from "lucide-react";
import SectionHead from "./SectionHead";
import CodeBlock from "./CodeBlock";

const SURFACES = [
  {
    icon: SquareTerminal,
    api: "fx acp",
    desc: "将原生 agent 连接到编辑器及其他 Agent Client Protocol 客户端。",
  },
  {
    icon: FileCode2,
    api: "createFxAgent()",
    desc: "借助 libfx（fx-core.wasm）将 agent 核心嵌入 JavaScript 宿主环境。",
  },
  {
    icon: MonitorSmartphone,
    api: "createFxTerminal()",
    desc: "借助 fx-term.wasm 在任意页面中嵌入交互式终端。",
  },
];

export default function Embed() {
  return (
    <section id="embed" className="relative border-y border-line bg-bg-2 py-24 sm:py-32">
      <div className="glow-violet pointer-events-none absolute -left-40 top-1/3 h-[400px] w-[400px]" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="06"
          eyebrow="嵌入 fx"
          title={
            <>
              它不只是 CLI，
              <span className="text-ink-3">更是一个框架</span>
            </>
          }
          desc="fx 可构建为原生二进制或 WebAssembly。嵌入它的应用只需提供网络传输、会话存储、配置、权限处理与终端 I/O。"
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0 space-y-4">
            {SURFACES.map((s, i) => (
              <div
                key={s.api}
                className="reveal card-hover group flex items-center gap-5 rounded-xl border border-line bg-surface p-5"
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-2 text-accent">
                  <s.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <code className="font-mono text-sm font-semibold text-accent">{s.api}</code>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-3">{s.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-3 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </div>
            ))}

            <p className="reveal pt-2 text-[13px] leading-relaxed text-ink-3">
              ACP 客户端可以在运行中的回合里发消息引导（steering）、提供会话系统提示与工作区，
              并通过 ACP 连接直接托管自己的 MCP 服务器。
            </p>
          </div>

          <div className="reveal min-w-0 space-y-4" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold">libfx · npm</span>
                <a
                  href="https://www.npmjs.com/package/libfx"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                >
                  npmjs.com/package/libfx
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
              <p className="mb-3 text-[12.5px] leading-relaxed text-ink-3">
                SDK 已发布为 libfx，Node.js 里可用原生插件或 Wasm，浏览器里直接跑 Wasm。
                自 v0.0.14 起 libfx 开箱即持久化，本地 / Vercel / 自建同一套 API；宿主可以添加自己的工具、MCP 客户端与 skills。
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  ["Node.js", "https://fx.sh/docs/lib/node"],
                  ["浏览器 Wasm", "https://fx.sh/docs/lib/webassembly"],
                  ["Next.js", "https://fx.sh/docs/lib/examples"],
                  ["Nuxt", "https://fx.sh/docs/lib/examples"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-lg border border-line bg-bg-2 px-3 py-2 text-[12.5px] text-ink-2 transition-colors hover:border-accent/40 hover:text-ink"
                    >
                      {label}
                      <ArrowRight className="h-3 w-3 text-ink-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <CodeBlock title="从源码构建">
              <span className="text-ink-3">{"# 需要 Zig 0.17.1"}</span>
              {"\n"}
              <span className="text-accent">git</span> clone https://github.com/vercel-labs/fx.git
              {"\n"}
              <span className="text-accent">cd</span> fx{"\n"}
              <span className="text-accent">zig</span> build
              {"\n"}
              ./zig-out/bin/fx <span className="text-amber">--version</span>
            </CodeBlock>
            <div className="mt-4 grid grid-cols-3 gap-4 rounded-xl border border-line bg-surface p-5 text-center font-mono">
              <div>
                <div className="text-lg font-semibold text-accent">macOS</div>
                <div className="mt-1 text-[11px] text-ink-3">x86_64 · arm64</div>
              </div>
              <div className="border-x border-line">
                <div className="text-lg font-semibold text-accent">Linux</div>
                <div className="mt-1 text-[11px] text-ink-3">x86_64 · arm64</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-accent">Wasm</div>
                <div className="mt-1 text-[11px] text-ink-3">libfx · 浏览器</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
