import { Cloud, Cpu, Rocket, SlidersHorizontal } from "lucide-react";
import SectionHead from "./SectionHead";
import CodeBlock from "./CodeBlock";

const SIGN_IN = [
  { cmd: "fx login vercel", label: "Vercel AI Gateway", desc: "走 Vercel 账号，默认团队可在终端里切换，不影响其他终端。" },
  { cmd: "fx login vercel --api-key", label: "AI Gateway API 密钥", desc: "无账号时直接填密钥走网关计费。" },
  { cmd: "fx login google", label: "Google AI Ultra 套餐", desc: "用 Google AI Ultra 套餐登录；/usage 与 fx usage 可查每月额度与重置时间。" },
  { cmd: "fx login google --api-key", label: "Gemini API 密钥", desc: "用 Gemini API 密钥或 GEMINI_API_KEY；/provider 里也能直接选择。" },
  { cmd: "fx login codex", label: "ChatGPT 订阅", desc: "OpenAI Codex OAuth，直接用你的订阅额度。" },
  { cmd: "fx login grok", label: "Grok 订阅", desc: "xAI OAuth，模型列表取自订阅实时目录。" },
];

export default function Models() {
  return (
    <section id="models" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHead
          index="04"
          eyebrow="模型与供应商"
          title={
            <>
              你已经有的订阅，
              <span className="text-ink-3">就是模型来源</span>
            </>
          }
          desc="fx 不绑定任何一家供应商：网关、Google AI Ultra / Gemini、ChatGPT / Grok 订阅、自建端点都行，还能指定 Gateway 背后的路由顺序。"
        />

        <div className="reveal overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="text-sm font-semibold">六种登录方式</span>
            <span className="font-mono text-[11px] text-ink-3">fx login</span>
          </div>
          <div className="grid gap-px bg-line/60 sm:grid-cols-2">
            {SIGN_IN.map((s) => (
              <div key={s.cmd} className="bg-surface px-5 py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <code className="font-mono text-[12.5px] text-accent">{s.cmd}</code>
                  <span className="text-[13px] font-medium">{s.label}</span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-3">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="reveal min-w-0 space-y-4">
            <div className="card-hover rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Cpu className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">自定义模型连接</h3>
              </div>
              <p className="mb-4 text-[13px] leading-relaxed text-ink-3">
                任何 OpenAI Chat Completions 端点都能起一个具名连接——本地 Ollama、OpenRouter、
                vLLM 都一样。凭据只从该连接自己的环境变量读取。
              </p>
              <CodeBlock title="custom connections">
                <span className="text-ink-3">{"// ~/.fx/settings.json"}</span>
                {"\n"}
                <span className="text-accent-2">"connections"</span>
                <span className="text-ink-2">: {"{"}</span>
                {"\n  "}
                <span className="text-accent-2">"local"</span>
                <span className="text-ink-2">: {"{"}</span>
                {"\n    "}
                <span className="text-accent-2">"base_url"</span>
                <span className="text-ink-2">: </span>
                <span className="text-amber">"http://localhost:11434/v1"</span>
                <span className="text-ink-2">,</span>
                {"\n    "}
                <span className="text-accent-2">"api_key_env"</span>
                <span className="text-ink-2">: </span>
                <span className="text-amber">"OLLAMA_API_KEY"</span>
                {"\n  "}
                <span className="text-ink-2">{"}"}</span>
                {"\n"}
                <span className="text-ink-2">{"}"}</span>
              </CodeBlock>
              <div className="mt-3 rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed">
                <span className="text-accent">fx</span> provider local{"\n"}
                <span className="text-accent">FX_PROVIDER</span>=openrouter{" "}
                <span className="text-accent">FX_MODEL</span>=openai/gpt-4.1{" "}
                <span className="text-accent">fx</span> ask{" "}
                <span className="text-amber">"review this change"</span>
              </div>
            </div>

            <div className="card-hover rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <SlidersHorizontal className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">Gateway 供应商路由</h3>
              </div>
              <p className="text-[13px] leading-relaxed text-ink-3">
                同一个模型在网关上往往由多个供应商供应（Anthropic、Bedrock、Vertex……）。
                指定顺序与是否允许回退，slug 就是网关侧标识符。
              </p>
              <div className="mt-3 rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed">
                <span className="text-ink-3">{"// settings.json 或项目 .fx.json"}</span>
                {"\n"}
                <span className="text-accent-2">"provider_order"</span>
                <span className="text-ink-2">: [</span>
                <span className="text-amber">"bedrock"</span>
                <span className="text-ink-2">, </span>
                <span className="text-amber">"anthropic"</span>
                <span className="text-ink-2">],</span>
                {"\n"}
                <span className="text-accent-2">"provider_strict"</span>
                <span className="text-ink-2">: </span>
                <span className="text-red">false</span>
              </div>
              <p className="mt-3 font-mono text-[11.5px] leading-relaxed text-ink-3">
                fx --provider-order azure,openai --provider-strict{"\n"}
                FX_PROVIDER_ORDER=vertex FX_PROVIDER_STRICT=1 fx
              </p>
            </div>
          </div>

          <div className="reveal min-w-0 space-y-4" style={{ ["--reveal-delay" as string]: "100ms" }}>
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Rocket className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">Ultrafast 极速层</h3>
                <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10.5px] text-accent">
                  更高价
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-ink-2">
                默认关闭。对网关元数据标为支持 Ultra 的 OpenAI 模型，请求{" "}
                <code className="font-mono text-ink">openai.serviceTier: "ultrafast"</code>。
                目前 Astra 符合条件；fx 不会自动开启，换模型会清掉已有请求。
              </p>
              <div className="mt-3 rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed">
                <span className="text-accent">fx</span> --ultrafast{"\n"}
                <span className="text-accent">fx</span> ask --ultrafast{" "}
                <span className="text-amber">"review this change"</span>
                {"\n"}
                <span className="text-accent">fx</span> acp --ultrafast{"\n"}
                <span className="text-ink-3">{"# 会话内：/ultrafast on | off | status"}</span>
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-ink-3">
                <code className="font-mono">ultrafast_requested</code> 只表示“已请求”，不代表供应商一定按该层提供服务。
                subagent 继承父回合的请求；标题、审阅、压缩等后台调用不使用极速层。
              </p>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Cloud className="h-4 w-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-[15px] font-semibold">Token Pass 与推理力度</h3>
                <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10.5px] text-accent">
                  v0.0.17
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-ink-3">
                Vercel Token Pass 的模型排在选择器最前面；会话的标题、图片与 auto 模式审查也走 Token Pass 模型。
                每个模型可选的 reasoning effort 不一样，Fast 模式也只有部分模型支持，fx 会按实际可用能力展示选择器。
              </p>
              <div className="mt-3 rounded-lg border border-line bg-bg-2 px-3.5 py-3 font-mono text-[11.5px] leading-relaxed">
                <span className="text-accent">fx</span> credits{"\n"}
                <span className="text-accent">fx</span> --model openai/gpt-6-astra --effort high --fast{"\n"}
                <span className="text-accent">fx</span> ask --model openai/gpt-6-astra --effort high{"\n"}
                <span className="text-ink-3">{"# 会话内：/credits · /model · /fast · /effort"}</span>
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-ink-3">
                Fast 模式仍是显式选择，不会自动开启。按 Ctrl+T 可以在会话里循环切换推理力度。
                网关额度或 Google AI Ultra 月额度用尽时，可以用另一个供应商重试同一条提示词。
              </p>
            </div>

            <p className="text-[12.5px] leading-relaxed text-ink-3">
              保存的会话拒绝对着已变更的端点或认证身份恢复——换连接等于换身份。
              详见{" "}
              <a
                href="https://fx.sh/docs/configure-fx/custom-model-connections"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline underline-offset-2"
              >
                自定义模型连接
              </a>{" "}
              与{" "}
              <a
                href="https://fx.sh/docs/configure-fx/models"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline underline-offset-2"
              >
                模型
              </a>
              。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}