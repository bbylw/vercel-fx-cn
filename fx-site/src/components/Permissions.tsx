import { CheckCircle2, ShieldAlert, ShieldCheck, Unlock } from "lucide-react";
import SectionHead from "./SectionHead";
import CodeBlock from "./CodeBlock";

const MODES = [
  {
    icon: ShieldAlert,
    name: "ask",
    label: "先问再做",
    desc: "未解决的敏感工具调用前弹出人工审批。",
  },
  {
    icon: ShieldCheck,
    name: "auto",
    label: "自动审查",
    desc: "先应用已存规则，再自动审查剩余调用；审查不可用时回退人工确认。",
    highlight: true,
  },
  {
    icon: Unlock,
    name: "yolo",
    label: "完全放开",
    desc: "禁用权限检查与命令沙箱，仅在你愿意失去整个容器时使用。",
  },
];

export default function Permissions() {
  return (
    <section id="security" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="05"
          eyebrow="权限与安全"
          title={
            <>
              每一次调用，
              <span className="text-ink-3">先过权限运行时</span>
            </>
          }
          desc="读文件、搜索、glob 不需要审批；写入、删除、执行命令与触达工作区之外的路径，都会被拦下来。"
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="space-y-4">
            {MODES.map((m, i) => (
              <div
                key={m.name}
                className={`reveal card-hover flex items-start gap-4 rounded-xl border p-5 ${
                  m.highlight
                    ? "border-accent/35 bg-accent/5"
                    : "border-line bg-surface"
                }`}
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                    m.highlight
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-line bg-bg-2 text-ink-3"
                  }`}
                >
                  <m.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <code className="font-mono text-sm font-semibold">{m.name}</code>
                    {m.highlight && (
                      <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10.5px] text-accent">
                        默认
                      </span>
                    )}
                    <span className="text-xs text-ink-3">{m.label}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-3">{m.desc}</p>
                </div>
              </div>
            ))}

            <div className="reveal rounded-xl border border-line bg-surface p-5">
              <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                审批只有三个选项
              </div>
              <p className="text-[13px] leading-relaxed text-ink-3">
                <span className="font-mono text-ink-2">y</span> 仅此一次 ·{" "}
                <span className="font-mono text-ink-2">a</span> 本次会话不再询问（生成会话授权） ·{" "}
                <span className="font-mono text-ink-2">n</span> 拒绝。授权范围精确等于提示里展示的内容——
                <span className="font-mono text-ink-2">/permissions remember</span> 可存储确认过的精确规则，
                <span className="font-mono text-ink-2">/permissions revoke</span> 按 ID 撤销。
              </p>
            </div>
          </div>

          <div className="reveal space-y-4" style={{ ["--reveal-delay" as string]: "100ms" }}>
            <CodeBlock title="~/.fx/settings.json · 持久规则">
              <span className="text-ink-3">{"{"}</span>
              {"\n  "}
              <span className="text-accent-2">"permission"</span>
              <span className="text-ink-2">: {"{"}</span>
              {"\n    "}
              <span className="text-accent-2">"bash"</span>
              <span className="text-ink-2">: {"{"}</span>
              {"\n      "}
              <span className="text-amber">"git *"</span>
              <span className="text-ink-2">: </span>
              <span className="text-accent">"allow"</span>
              <span className="text-ink-2">,</span>
              {"\n      "}
              <span className="text-amber">"git push *"</span>
              <span className="text-ink-2">: </span>
              <span className="text-red">"deny"</span>
              {"\n    "}
              <span className="text-ink-2">{"},"}</span>
              {"\n    "}
              <span className="text-accent-2">"edit"</span>
              <span className="text-ink-2">: {"{"}</span>
              {"\n      "}
              <span className="text-amber">"docs/*"</span>
              <span className="text-ink-2">: </span>
              <span className="text-accent">"allow"</span>
              <span className="text-ink-2">,</span>
              {"\n      "}
              <span className="text-amber">"*"</span>
              <span className="text-ink-2">: </span>
              <span className="text-red">"deny"</span>
              {"\n    "}
              <span className="text-ink-2">{"}"}</span>
              {"\n  "}
              <span className="text-ink-2">{"}"}</span>
              {"\n"}
              <span className="text-ink-3">{"}"}</span>
            </CodeBlock>

            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="mb-3 font-mono text-xs text-ink-3">SANDBOX · 命令沙箱</div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-line bg-bg-2 p-3.5">
                  <code className="font-mono text-[13px] font-semibold text-accent">os</code>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-3">
                    macOS 原生沙箱：可读，写仅限工作区与临时路径
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-bg-2 p-3.5">
                  <code className="font-mono text-[13px] font-semibold text-accent">none</code>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-3">
                    不加 fx 隔离，交给宿主操作系统的既有防线
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-bg-2 p-3.5">
                  <code className="font-mono text-[13px] font-semibold text-accent">auto</code>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-3">
                    宿主支持时选 os，否则回落 none
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-ink-3">
                权限决定命令「能不能跑」，沙箱决定它跑起来之后「能碰什么」。命令审批与扩大沙箱范围是两次独立的确认。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
