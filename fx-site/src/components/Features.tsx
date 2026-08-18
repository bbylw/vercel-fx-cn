import {
  Blocks,
  Boxes,
  Cpu,
  MemoryStick,
  Package,
  SquareTerminal,
  Type,
  Zap,
} from "lucide-react";
import SectionHead from "./SectionHead";

const FEATURES = [
  {
    icon: Package,
    title: "≈7.8 MiB 单二进制",
    desc: "为即刻安装而设计，可直接嵌入资源受限环境与代理沙箱，无运行时依赖。",
  },
  {
    icon: Zap,
    title: "瞬时可提示",
    desc: "fx 冷启动仅需 10 µs，接受输入前不做任何多余工作或 I/O，天生适合程序化调用。",
  },
  {
    icon: Boxes,
    title: "一等 Wasm 支持",
    desc: "由 Zig 工具链产出最优的 fx.wasm 构建，进一步压缩体积，网络栈完全可插拔。",
  },
  {
    icon: MemoryStick,
    title: "极低内存占用",
    desc: "内存基线仅为个位数 MB，可以在一台机器上并行运行大量 fx 实例。",
  },
  {
    icon: SquareTerminal,
    title: "Shell 式交互",
    desc: "默认保留滚动历史、输出克制、极少整屏重绘——形态贴近 Unix shell 而非 TUI IDE。",
  },
  {
    icon: Type,
    title: "上下文高效",
    desc: "极小的系统提示词与工具定义，节省 token 成本，换来最优的首字延迟（TTFT）。",
  },
  {
    icon: Blocks,
    title: "小核心 · 大扩展",
    desc: "通过 skills、plugins 与 MCP 扩展小而稳的核心，以 Unix 哲学对待一切扩展性。",
  },
  {
    icon: Cpu,
    title: "模型无关",
    desc: "本地推理、AI 网关、直连供应商 API 或订阅——fx 对模型与供应商保持中立。",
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
          desc="从系统提示词设计到工具与功能集，fx 在每一层都做减法——剩下的每一处都是为了研究与嵌入。"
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
