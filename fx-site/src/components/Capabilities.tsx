import { Bot, Globe, Plug, Sparkles } from "lucide-react";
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
      "/mcp add slack 一条命令完成配置、登录与连接",
    ],
    code: "/mcp add local-tools npx -y \\\n  @modelcontextprotocol/server-everything",
  },
  {
    icon: Bot,
    tag: "subagents",
    title: "子代理",
    desc: "直接在对话里让 fx 委派：一次性任务或具名代理，同一工作区、独立模型与推理力度。",
    points: [
      "用前沿模型规划与审阅，把实现交给更便宜的模型",
      "子代理运行时可继续追问反馈，最终结果回到主对话",
      "继承父会话的权限上限，不能再创建子代理",
    ],
    code: "让一个子代理用 Kimi K3 实现这个方案，\n把改动和测试结果带回来审阅",
  },
  {
    icon: Globe,
    tag: "web search",
    title: "Web 搜索",
    desc: "经 AI Gateway 的网页搜索，默认 Exa、回退 Parallel；也可以直接读取已知 URL。",
    points: [
      "拿当前公开信息，不靠模型记忆里的过期事实",
      "网关自动开启缓存，减少重复查询成本",
      "搜索结果进入转录，可被后续压缩检索",
    ],
    code: "查一下这个错误码在 Bun 里的当前状态\n以及 issue 的最新进展",
  },
  {
    icon: Plug,
    tag: "slack",
    title: "Slack 接入",
    desc: "连上你自己的 Slack 账号，工具立刻在会话里可用；也能从 CLI 安装工作区机器人。",
    points: [
      "/mcp add slack 或 fx mcp add slack 一条命令搞定",
      "凭据存在本机，OAuth 与 scope 受 fx.sh 桥接约束",
      "fx slack install / status / refresh 管理机器人安装",
    ],
    code: "/mcp add slack\nfx slack status --json",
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
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 100}ms` }}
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

              <pre className="mt-6 min-w-0 overflow-x-auto whitespace-pre-wrap rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed text-accent/90">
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