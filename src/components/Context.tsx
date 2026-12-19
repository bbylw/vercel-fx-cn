import { Image, Layers, Palette, ScrollText } from "lucide-react";
import SectionHead from "./SectionHead";
import CodeBlock from "./CodeBlock";

export default function Context() {
  return (
    <section id="context" className="relative border-y border-line bg-bg-2 py-24 sm:py-32">
      <div className="bg-dots mask-fade-y pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="05"
          eyebrow="上下文与视觉"
          title={
            <>
              会话可以很长，
              <span className="text-ink-3">但不会失忆</span>
            </>
          }
          desc="上下文装不下时 fx 自动压缩，原始记录逐字保留、可搜索、可按 ID 打开；没发出的草稿也不会丢。"
        />

        <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
          <div className="reveal min-w-0 space-y-4">
            <article className="card-hover rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Image className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">图片与视觉</h3>
              </div>
              <ul className="space-y-2.5 text-[13px] leading-relaxed text-ink-3">
                <li className="flex gap-2.5">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  <span>
                    直接粘贴图片，或用 <code className="font-mono text-ink-2">/image PATH</code>、
                    <code className="font-mono text-ink-2">fx ask --image PATH</code> 附加。
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  <span>
                    让 agent <code className="font-mono text-ink-2">read_file</code> 读取 PNG、JPEG、GIF、WebP。
                    发不出去时它会用系统里已有的图片工具（macOS 的 sips、Linux 的 ffmpeg）另存一份
                    <span className="text-ink-2">新</span>文件，不动原件。
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  每次请求前 fx 检查图片总数：不超过 20 张时每边最多 8000 像素，超过 20 张降到
                  2000；单张编码上限 5 MiB。
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  <span>
                    仍然放不下时，模型会拿到源路径与原因，并请你提供更小的副本或安装许可。
                  </span>
                </li>
              </ul>
            </article>

            <article className="card-hover rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">草稿、分叉与额外工作区</h3>
              </div>
              <p className="mb-3 text-[13px] leading-relaxed text-ink-3">
                输入框里没发出的文字会在停止输入片刻后保存，崩溃、重启或关窗后恢复；发送失败可以改一改或重试。
                <code className="font-mono text-ink-2">/fork</code> 可在当前回合结束后从这一轮分叉出一个新会话，
                <code className="font-mono text-ink-2">/rename</code> 不带标题时会根据最近的消息生成标题。
                一个主工作区之外，还能把其他目录加进来：永久保存，或只在本次运行用
                <code className="font-mono text-ink-2">--add-dir</code>。
              </p>
              <div className="rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed">
                <span className="text-accent">fx</span> workspace add ../shared
                {"\n"}
                <span className="text-accent">fx</span> --add-dir /tmp/fixtures --no-additional-dirs
              </div>
            </article>
          </div>

          <div className="reveal min-w-0 space-y-4" style={{ ["--reveal-delay" as string]: "100ms" }}>
            <article className="rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <ScrollText className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">上下文压缩</h3>
              </div>
              <p className="mb-3 text-[13px] leading-relaxed text-ink-3">
                请求达到模型可用输入的 80% 时自动开始压缩。最新几轮原样保留，你的消息与 agent 最终回复逐字保存；
                工具调用会写成 shell zig build test (failed, exit 1, 3120 bytes) 这样的记录。
                更早的轮次带 M3 这样的 ID 整体保存，工具结果带 T12，更早的压缩带 L2。
              </p>
              <p className="mb-3 text-[13px] leading-relaxed text-ink-3">
                agent 可以按文本搜索这些记录，或用 read_tool_result 按 ID 打开。
                条目不会被重写：后来的条目可以说自己替代了早先的条目，状态条目可以关掉它回答的开放条目。
              </p>
              <CodeBlock title="compaction">
                <span className="text-ink-3">{"// 自动压缩的触发点，10–80"}</span>
                {"\n"}
                <span className="text-accent-2">"auto_compact_percent"</span>
                <span className="text-ink-2">: </span>
                <span className="text-amber">60</span>
                {"\n\n"}
                <span className="text-ink-3">{"# 只对本次运行生效"}</span>
                {"\n"}
                <span className="text-accent">FX_AUTO_COMPACT_PERCENT</span>=60{" "}
                <span className="text-accent">fx</span>
              </CodeBlock>
              <p className="mt-3 text-[12px] leading-relaxed text-ink-3">
                自动压缩紧跟在对话之后发出，好让供应商复用缓存；会话内用{" "}
                <code className="font-mono text-ink-2">/compact</code> 立即压缩。
                v0.0.18 起，如果模型供应商自己能压缩对话，就由供应商来写压缩，fx 把最新 4 轮保持原样；
                长对话的内存占用也比之前少 70%。
              </p>
            </article>

            <article className="rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Palette className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">主题与终端</h3>
              </div>
              <p className="mb-3 text-[13px] leading-relaxed text-ink-3">
                自带四套命名主题，各含明暗变体；在 <code className="font-mono text-ink-2">/theme</code> 里移动即可预览整个终端，
                回车保存、Esc 返回。也可以把 VS Code 格式的主题放到 ~/.fx/themes/&lt;name&gt;.json，
                或用 <code className="font-mono text-ink-2">fx theme set &lt;name&gt;</code> 从命令行设置。
              </p>
              <div className="rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed">
                <span className="text-accent">fx</span> theme set nord{"\n"}
                <span className="text-accent">FX_THEME</span>=light{" "}
                <span className="text-accent">fx</span>
                {"\n"}
                <span className="text-ink-3">{"# 命令跑在登录 shell 里：zsh/bash 启动文件照常生效"}</span>
                {"\n"}
                <span className="text-accent">/shell</span> reload
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-ink-3">
                启动文件只执行一次并缓存结果，慢的 .zshrc 不会拖慢每一条命令；改过启动文件后 fx 会自动重载。
                命令环境里会带上 AI_AGENT=fx，方便开发工具识别 fx。
                <span className="text-ink-3">（示例主题名请以 /theme 列表为准。）</span>
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}