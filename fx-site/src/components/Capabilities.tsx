import { Bot, Plug, Sparkles } from "lucide-react";
import SectionHead from "./SectionHead";

const CAPS = [
  {
    icon: Sparkles,
    tag: "skills",
    title: "Skills 技能",
    desc: "一个目录加一份 SKILL.md。启动时只发现元数据，指令在你或代理调用它时才进入上下文。",
    points: [
      "YAML frontmatter + Markdown 指令，多代理目录约定兼容",
      "/skills 交互式目录浏览，$ 直接搜索并插入提示词",
      "受管安装统一落在 ~/.fx/skills，从不写进别人的目录",
    ],
    code: "/skills install vercel-labs/agent-skills \\\n  --skill find-skills",
  },
  {
    icon: Plug,
    tag: "mcp",
    title: "MCP 客户端",
    desc: "配置只读自 ~/.fx/mcp.json，仓库级配置永不加载——克隆一个仓库无法给你的环境加服务器。",
    points: [
      "stdio / Streamable HTTP / SSE 传输，OAuth PKCE + Keychain 凭据",
      "工具懒发现：先搜索再按需加载 schema，大目录不吃上下文",
      "健康快照不打印命令、密钥与 URL，环境值永不外泄",
    ],
    code: '/mcp add local-tools npx -y \\\n  @modelcontextprotocol/server-everything',
  },
  {
    icon: Bot,
    tag: "subagents",
    title: "子代理",
    desc: "由代理控制的子 fx 会话：同一工作区与运行时，独立的模型、推理力度、权限与转录。",
    points: [
      "一次性 / 常驻两种模式，常驻子代理可持续接收新指令",
      "ctrl+x 管理器：创建、改名、换模型、审批、重挂父节点",
      "父子消息持久化排队，无需复制完整转录到父上下文",
    ],
    code: '{ "create": { "name": "researcher",\n  "mode": "persistent", "effort": "high" } }',
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="03"
          eyebrow="扩展能力"
          title={
            <>
              小核心之外，
              <span className="text-ink-3">一切皆可插拔</span>
            </>
          }
          desc="像 Unix 管道一样组合：用 skills 沉淀可复用指令，用 MCP 连接外部工具，把独立工作委派给子代理。"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {CAPS.map((c, i) => (
            <article
              key={c.tag}
              className="reveal card-hover group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-7"
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-bg-2 text-accent transition-transform duration-300 group-hover:-rotate-6">
                  <c.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <span className="rounded-full border border-line bg-bg-2 px-2.5 py-1 font-mono text-[11px] text-ink-3">
                  {c.tag}
                </span>
              </div>

              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-2">{c.desc}</p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-3">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                    {p}
                  </li>
                ))}
              </ul>

              <pre className="mt-6 min-w-0 overflow-x-auto rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed text-accent/90">
                {c.code}
              </pre>
            </article>
          ))}
        </div>

        <p className="reveal mt-8 text-center text-[13px] text-ink-3">
          项目级指令文件可在其作用域内互相链接；受管理的 skills、SKILL.md、资源与转义链接保持 no-follow。
          <span className="mx-1.5 font-mono text-ink-3/60">·</span>
          <code className="font-mono text-ink-2">fx status</code> 与{" "}
          <code className="font-mono text-ink-2">fx doctor</code> 会在不启动服务器的情况下报告无效的受信任 MCP 配置。
        </p>
      </div>
    </section>
  );
}
