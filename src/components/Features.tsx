import {
  Blocks,
  Boxes,
  Cpu,
  Gauge,
  Image,
  Package,
  SquareTerminal,
  Zap,
} from "lucide-react";
import SectionHead from "./SectionHead";

const FEATURES = [
  {
    icon: Package,
    title: "单二进制，装完即用",
    desc: "没有运行时需要安装，笔记本、CI 与 agent 沙箱里表现一致；安装器只把它放进 ~/.local/bin。",
  },
  {
    icon: Gauge,
    title: "2 ms 基准预算",
    desc: "上游 CI 会拦住任何一条基准命令（如 fx help、fx status --json）在 Linux 上超过 2 ms 的提交。",
  },
  {
    icon: Boxes,
    title: "更省内存，恢复更快",
    desc: "macOS 上读 100 个文件后内存从 145 MiB 降到 21 MiB；Linux 上 1 万条已存会话重开 /resume 从 105 ms 降到 3.39 ms。",
  },
  {
    icon: SquareTerminal,
    title: "自动更新，崩溃自愈",
    desc: "空闲时自动重启装上更新，Ctrl+G 可在回合中升级；崩溃或关窗后 fx -c 会以同一个回合继续。",
  },
  {
    icon: Zap,
    title: "草稿不丢",
    desc: "输入框里没发出的文字会保存下来，崩溃、重启或关窗后都能恢复；发送失败时可以改一改或重试。",
  },
  {
    icon: Cpu,
    title: "内置四套主题",
    desc: "v0.0.19 起自带四套命名主题，含明暗变体；在 /theme 里移动即可预览整个终端，回车保存。",
  },
  {
    icon: Image,
    title: "视觉与图片",
    desc: "粘贴图片、fx ask --image、read_file 读取 PNG/JPEG/GIF/WebP；过大的 PNG 可改发缩小的 JPEG 副本，不动原文件。",
  },
  {
    icon: Blocks,
    title: "libfx 嵌入",
    desc: "发布到 npm 的 libfx 在 Node.js 原生插件与 WebAssembly 中跑同一个核心，宿主掌控存储、网络与工具。",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="01"
          eyebrow="特性"
          title={
            <>
              少即是多，
              <span className="text-ink-3">快即是优雅</span>
            </>
          }
          desc="从内存占用到恢复速度，fx 在每一层都做减法：v0.0.21 让 macOS 上的文件读取内存减少 85%，/resume 重开快 30 倍。"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="reveal card-hover group relative overflow-hidden rounded-xl border border-line bg-surface p-6"
              style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/8 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg-2 text-accent">
                  <f.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <span className="font-mono text-[11px] text-ink-3/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mb-2 text-[15px] font-semibold">{f.title}</h3>
              <p className="text-[13px] leading-relaxed text-ink-3">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
