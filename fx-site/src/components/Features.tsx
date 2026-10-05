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
    title: "6.74 MiB 单二进制",
    desc: "为即刻安装而设计，可直接嵌入资源受限环境与代理沙箱，无运行时依赖。",
  },
  {
    icon: Gauge,
    title: "启动快 1.6–23×",
    desc: "v0.0.13 重写了 shell 与退出路径：shell 调用最高快 8.6×，退出版本最高快 44×。",
  },
  {
    icon: Zap,
    title: "Ultrafast 极速层",
    desc: "对 Gateway 上符合条件的 OpenAI 模型请求更高价的服务层，启动最高快 23×。",
  },
  {
    icon: Boxes,
    title: "libfx 嵌入",
    desc: "发布到 npm 的 libfx 可在 Node.js 与浏览器中运行代理或终端，宿主掌控存储与网络。",
  },
  {
    icon: SquareTerminal,
    title: "Shell 式交互",
    desc: "命令跑在你的登录 shell 里，别名、函数与 PATH 都如常生效；启动文件只跑一次。",
  },
  {
    icon: Image,
    title: "视觉与图片",
    desc: "粘贴图片、`fx ask --image`、`read_file` 读取 PNG/JPEG/GIF/WebP，自动缩放而不改原文件。",
  },
  {
    icon: Blocks,
    title: "小核心 · 大扩展",
    desc: "通过 skills、MCP 与子代理扩展小而稳的核心，以 Unix 哲学对待一切扩展性。",
  },
  {
    icon: Cpu,
    title: "模型无关",
    desc: "Vercel AI Gateway、ChatGPT / Grok 订阅，或你自己的 OpenAI 兼容端点（如 Ollama）。",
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
          desc="从系统提示词设计到工具与功能集，fx 在每一层都做减法——同时把性能、视觉与嵌入做到能上生产。"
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
