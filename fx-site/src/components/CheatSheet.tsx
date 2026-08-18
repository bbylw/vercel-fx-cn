import SectionHead from "./SectionHead";

const COMMANDS = [
  { cmd: "/", desc: "打开可用命令列表" },
  { cmd: "@", desc: "查找文件" },
  { cmd: "$", desc: "查找技能" },
  { cmd: "/status", desc: "查看模型、工作区、权限与会话" },
  { cmd: "/models", desc: "选择模型" },
  { cmd: "/permissions", desc: "切换权限模式 / 管理规则" },
  { cmd: "/new", desc: "开始新会话" },
  { cmd: "/image", desc: "附加图片 ./path.png" },
  { cmd: "/usage", desc: "查看本地用量" },
  { cmd: "/feedback", desc: "打开反馈表单" },
  { cmd: "/trace", desc: "生成私有 Markdown 诊断" },
  { cmd: "fx -r", desc: "打开会话选择器恢复工作" },
];

const SHORTCUTS = [
  { keys: "shift+enter", desc: "插入换行（alt+enter 亦可）" },
  { keys: "↑ / ↓", desc: "在草稿边缘翻阅提示词历史" },
  { keys: "esc", desc: "中断当前回合（ctrl+c 同效）" },
  { keys: "ctrl+o", desc: "打开回顾与完整转录，左右切换" },
  { keys: "ctrl+x", desc: "打开子代理管理器" },
  { keys: "ctrl+g", desc: "自动更新完成后重新加载" },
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
          index="06"
          eyebrow="速查表"
          title={
            <>
              像用 shell 一样
              <span className="text-ink-3">记住它</span>
            </>
          }
          desc="极简的命令面：一个斜杠、一个 @、一个 $，剩下的交给肌肉记忆。"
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
                诊断文件包含日志、会话上下文、运行时状态、权限设置与近期活动；
                macOS 上会复制到剪贴板，其他平台保存并打印路径。分享前请先脱敏。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
