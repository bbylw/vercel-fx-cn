import SectionHead from "./SectionHead";
import CodeBlock from "./CodeBlock";

const STEPS = [
  {
    step: "01",
    title: "安装并登录",
    desc: "安装脚本会把 fx 放入 ~/.local/bin。然后选一种登录：Vercel AI Gateway、Google AI Ultra 套餐、Gemini API 密钥、ChatGPT 或 Grok 订阅。",
    code: (
      <>
        <span className="text-accent">curl</span> -fsSL https://fx.sh/setup.sh | bash
        {"\n\n"}
        <span className="text-accent">fx</span> login{" "}
        <span className="text-ink-3">{"# vercel · google · codex · grok"}</span>
        {"\n"}
        <span className="text-accent">fx</span> login google --api-key
        {"\n"}
        <span className="text-accent">fx</span> doctor --all{" "}
        <span className="text-ink-3">{"# 检查全部环境"}</span>
      </>
    ),
    title2: "bash",
  },
  {
    step: "02",
    title: "在项目目录运行",
    desc: "当前目录即成为主工作区。输入点名真实文件与命令的提示词，工具调用会随运行逐条出现在转录里；也可以在启动时直接带上第一句。",
    code: (
      <>
        <span className="text-accent">cd</span> your_project{"\n"}
        <span className="text-accent">fx</span>
        {"\n\n"}
        <span className="text-ink-3">{"# 或直接带提示词启动"}</span>
        {"\n"}
        <span className="text-accent">fx</span>{" "}
        <span className="text-amber">"summarize the failing tests"</span>
      </>
    ),
    title2: "bash",
  },
  {
    step: "03",
    title: "一次性的非交互请求",
    desc: "不需要会话？用 fx ask 发起单轮请求，支持 --json、--model、--image、--resume 与 --config，适合脚本与 CI；失败时以非零状态退出。",
    code: (
      <>
        <span className="text-accent">fx</span> ask{" "}
        <span className="text-amber">"explain the changes in this repository"</span>
        {"\n"}
        <span className="text-accent">fx</span> ask --json{" "}
        <span className="text-amber">"summarize the failing tests"</span> | jq -r .final_output
      </>
    ),
    title2: "bash",
  },
];

export default function QuickStart() {
  return (
    <section id="quickstart" className="relative border-y border-line bg-bg-2 py-24 sm:py-32">
      <div className="bg-dots mask-fade-y pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="02"
          eyebrow="快速开始"
          title={
            <>
              三步，
              <span className="text-ink-3">从零到第一个回合</span>
            </>
          }
          desc="fx 默认以 auto 权限模式启动：日常操作直接执行，其余动作先经模型审查，检查发现问题就扣住；空闲时还会自动升级。"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <div
              key={s.step}
              className="reveal flex min-w-0 flex-col rounded-xl border border-line bg-surface p-6"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs text-accent">{s.step}</span>
                <span className="h-px flex-1 bg-line" />
                <span className="h-1.5 w-1.5 rounded-full bg-line-2" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
              <p className="mb-5 flex-1 text-[13.5px] leading-relaxed text-ink-3">{s.desc}</p>
              <CodeBlock title={s.title2}>{s.code}</CodeBlock>
            </div>
          ))}
        </div>

        <div className="reveal mt-6 rounded-xl border border-accent/25 bg-accent/5 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="font-mono text-xs text-accent">TIP</span>
            <p className="flex-1 text-[13.5px] leading-relaxed text-ink-2">
              中断当前回合按 <Kbd>esc</Kbd> 或 <Kbd>ctrl+c</Kbd>；<Kbd>ctrl+o</Kbd> 打开回顾与完整转录；
              <Kbd>↓</Kbd> 或 <Kbd>ctrl+x</Kbd> 打开 agent 列表，<Kbd>ctrl+t</Kbd> 切换推理力度，<Kbd>ctrl+g</Kbd> 升级并重启（第二次取消）。输入 <Kbd>/</Kbd> 即可浏览全部命令。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="mx-0.5 rounded border border-line-2 bg-bg-2 px-1.5 py-0.5 font-mono text-[11px] text-ink-2">
      {children}
    </kbd>
  );
}
