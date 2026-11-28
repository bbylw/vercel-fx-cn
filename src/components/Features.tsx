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
    title: "subagent 并排工作",
    desc: "用 ↓ 或 Ctrl+X 打开 agent 列表：切换、对话、回答提问。每个 subagent 有自己的模型、力度与权限，最多嵌套两层。",
  },
  {
    icon: SquareTerminal,
    title: "工具视图，一次调用一行",
    desc: "工具行显示文件名而非完整路径，相关调用合并成一行，失败的调用也能一行说完。",
  },
  {
    icon: Zap,
    title: "按词流式回复",
    desc: "回复按词格式化抵达，首个词的中位延迟从 287.3 ms 降到 18.4 ms，不必等整段成形。",
  },
  {
    icon: Cpu,
    title: "MCP 下 Shell 快 3.1–4.8×",
    desc: "配置了 MCP 服务器时，shell 命令快 3.1–4.8×；单个服务器的工具 schema 只在模型查找时加载。",
  },
  {
    icon: Image,
    title: "视觉与图片",
    desc: "粘贴图片、fx ask --image、read_file 读取 PNG/JPEG/GIF/WebP，自动缩放而不改原文件。",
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
          desc="从工具定义到提示缓存，fx 在每一层都做减法：v0.0.17 把工具定义缩小 48.0%，后续输入 82.0% 命中提示缓存。"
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
