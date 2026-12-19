import SectionHead from "./SectionHead";

const COMMANDS = [
  { cmd: "/", desc: "打开可用命令列表" },
  { cmd: "@", desc: "查找文件（@~ @. @.. 快速定位目录）" },
  { cmd: "$", desc: "查找技能" },
  { cmd: "/model · /effort · /fast", desc: "选择模型、推理力度与 Fast 模式" },
  { cmd: "/provider · /login · /logout", desc: "选择供应商与登录方式" },
  { cmd: "/agents", desc: "打开 agent 列表（也可用 ↓ 或 Ctrl+X）" },
  { cmd: "/fork · /rename", desc: "在当前回合结束后分叉会话 / 重命名或自动生成标题" },
  { cmd: "/theme", desc: "预览并切换内置主题与你自己的主题" },
  { cmd: "/copy", desc: "复制最近回复里的命令、代码块或表格" },
  { cmd: "/trust", desc: "批准当前文件夹 .mcp.json 里的 MCP 服务器" },
  { cmd: "/launch · /close", desc: "在同一窗口再开一个 fx 实例 / 关掉它" },
  { cmd: "/ultrafast", desc: "开关 / 查看 Ultrafast 极速层状态" },
  { cmd: "/permissions · /allowlist", desc: "切换权限模式 / 管理持久规则（global · workspace）" },
  { cmd: "/compact", desc: "立即压缩较早的上下文" },
  { cmd: "/new · /clear · /reset", desc: "新会话（/reset 还会停掉后台进程）" },
  { cmd: "/resume", desc: "打开已保存会话选择器" },
  { cmd: "/image · /paste", desc: "附加图片 ./path.png 或剪贴板图片" },
  { cmd: "/mcp · /skills", desc: "管理 MCP 服务器与技能" },
  { cmd: "/workspace", desc: "管理额外的工作区目录" },
  { cmd: "/undo", desc: "撤销最近一次被跟踪的文件操作" },
  { cmd: "/usage · /credits", desc: "查看本地用量、Google AI Ultra 月额度与网关余额" },
  { cmd: "/status · /stats", desc: "运行状态 / 本次会话 token 与轮次" },
  { cmd: "/settings · /sound · /statusline", desc: "设置菜单 / 提示音 / 状态行" },
  { cmd: "/feedback · /trace", desc: "反馈表单 / 私有诊断 trace" },
  { cmd: "fx ask --json", desc: "非交互单轮请求，输出机器可读" },
  { cmd: "fx -c · fx -r", desc: "继续工作区记住的会话 / 选择会话" },
];

const SHORTCUTS = [
  { keys: "shift+enter", desc: "插入换行（alt+enter 亦可）" },
  { keys: "↑ / ↓", desc: "在草稿边缘翻阅提示词历史" },
  { keys: "↓ / ctrl+x", desc: "打开 agent 列表：查看、搜索、切换与关闭 agent" },
  { keys: "ctrl+t", desc: "循环切换推理力度" },
  { keys: "esc", desc: "中断当前回合（1 秒内再按才退出）" },
  { keys: "ctrl+c", desc: "先清空草稿；草稿空时中断，再按退出" },
  { keys: "ctrl+o", desc: "打开回顾与完整转录，左右切换" },
  { keys: "ctrl+p", desc: "输入时打开模型选择器" },
  { keys: "ctrl+g", desc: "升级并重启（空闲时自动重启；再按一次取消）" },
  { keys: "ctrl+l / cmd+k", desc: "清屏并保留会话内容" },
];

function Row({ cmd, desc }: { cmd: string; desc: string }) {
  return (
    <tr className="tbl-row-hover border-b border-line/60 last:border-0">
      <td className="py-2.5 pl-5 pr-4 align-middle">
        <code className="rounded border border-line bg-bg-2 px-2 py-0.5 font-mono text-[12px] text-accent">
          {cmd}
        </code>
      </td>
      <td className="py-2.5 pr-5 align-middle text-[13px] text-ink-2">{desc}</td>
    </tr>
  );
}

export default function CheatSheet() {
  return (
    <section id="cheatsheet" className="relative border-y border-line bg-bg-2 py-24 sm:py-32">
      <div className="bg-dots mask-fade-y pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="08"
          eyebrow="速查表"
          title={
            <>
              像用 shell 一样
              <span className="text-ink-3">记住它</span>
            </>
          }
          desc="极简的命令面：一个斜杠、一个 @、一个 $，剩下的交给肌肉记忆。输入 / 即可浏览全部命令。"
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="reveal overflow-hidden rounded-xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <span className="text-sm font-semibold">交互命令</span>
              <span className="font-mono text-[11px] text-ink-3">fx · REPL</span>
            </div>
            <table className="w-full">
              <tbody>
                {COMMANDS.map((c) => (
                  <Row key={c.cmd} cmd={c.cmd} desc={c.desc} />
                ))}
              </tbody>
            </table>
          </div>

          <div className="reveal overflow-hidden rounded-xl border border-line bg-surface" style={{ ["--reveal-delay" as string]: "90ms" }}>
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <span className="text-sm font-semibold">快捷键</span>
              <span className="font-mono text-[11px] text-ink-3">keybindings</span>
            </div>
            <table className="w-full">
              <tbody>
                {SHORTCUTS.map((c) => (
                  <Row key={c.keys} cmd={c.keys} desc={c.desc} />
                ))}
              </tbody>
            </table>
            <div className="border-t border-line px-5 py-4">
              <p className="text-[12.5px] leading-relaxed text-ink-3">
                <span className="font-mono text-ink-2">/trace</span> 生成私有诊断 trace（JSON Lines），
                可在 <span className="font-mono text-ink-2">fx.sh/share</span> 分享链接；其中会屏蔽拆行或折行切开的密钥。
                安全问题请走 <span className="font-mono text-ink-2">fx.sh/contact</span>，不要开公开 issue。
                v0.0.19 起可以用 <span className="font-mono text-ink-2">fx config set shortcuts.ctrl+f /fast</span> 绑定个人快捷键。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
