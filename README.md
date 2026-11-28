```
 ⠀⠀⠀⠀⠀⠀⣠⣾⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀⠀
 ⠀⠀⠀⠀⠀⢰⣿⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
 ⠀⠀⠀⣠⣶⣿⣿⣷⣶⡶⣶⣶⣆⠀⠀⠀⣴⣶⣶⠆
 ⠀⠀⠀⠉⢹⣿⣿⠉⠉⠀⠘⢿⣿⣧⣀⣾⣿⡿⠃⠀             Tiny, open, embeddable, native coding agent.
 ⠀⠀⠀⠀⣼⣿⡏⠀⠀⠀⠀⠀⠻⣿⣿⣿⠟⠀⠀⠀
 ⠀⠀⠀⢀⣿⣿⠃⠀⠀⠀⠀⢠⣦⠘⢿⣿⣷⡀⠀⠀            curl -fsSL https://fx.sh/setup.sh | bash
 ⠀⠀⠀⣸⣿⡟⠀⠀⠀⠀⣰⣿⣿⠗⠀⠻⣿⣿⣄⠀
 ⠀⠀⠀⣿⣿⠇⠀⠀⠀⠾⠿⠿⠋⠀⠀⠀⠘⠿⠿⠦             ⚠ 状态：实验性。风险自负。
  ⠀⣸⣿⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
 ⣿⣿⣿⠟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
```

fx 是一个用 Zig 编写的极简原生编码代理（coding agent）CLI，但开箱即用。它只有一个原生二进制，没有运行时需要安装，因此在你的笔记本、CI 与代理沙箱里表现一致。

它的输出形态更接近 Unix shell 而不是 IDE：对话打印进终端的 scrollback，而不是占满整个屏幕。

fx 生来就被设计成可嵌入、可扩展：脚本用 `fx ask` 调用它，编辑器通过 Agent Client Protocol（ACP）连接，JavaScript 应用则通过 [libfx](https://www.npmjs.com/package/libfx) 运行同一个代理核心并挂上自己的工具。skills、MCP 服务器与项目的 `AGENTS.md` 会为它补充知识与能力。

它是开源的（Apache-2.0）、模型无关（model-agnostic）的，状态为实验性。上游 CI 会拦住任何一条基准命令（如 `fx help`、`fx status --json`）在 Linux 上超过 2 ms 的提交，Apple silicon 的稳定版还要满足固定的体积上限。

本仓库根目录就是这个站点（Vite + React）的源码，本文件是它的说明；站点内容根据上游 README 与 [fx.sh 文档](https://fx.sh/docs)整理，是非官方中文介绍页，对应上游 v0.0.18。

```bash
bun install
bun run dev      # 本地预览
bun run build    # 产物在 dist/
```

## 主要特性

- **小而快**：单二进制、无运行时依赖，基准命令 2 ms 的预算由上游 CI 强制执行。
- **内置工具**：查找、读取、编辑文件，运行 shell 命令，搜索网页与读取 URL，把工作委派给子代理；开发服务器或文件监听可以边跑边用。
- **模型自由**：登录 Vercel AI Gateway，用 ChatGPT / Grok 订阅或 Vercel Token Pass，或接任意 OpenAI 兼容的 Chat Completions 端点（Ollama、OpenRouter……）。
- **内联输出**：对话像普通命令的输出一样留在 scrollback 里，可滚动、可搜索、可复制，tmux 的复制模式照常可用。
- **你自己的 shell**：命令跑在你的登录 shell 里，别名、函数与 `PATH` 都如常生效；启动文件只执行一次并复用结果。
- **权限**：默认 `auto` 模式下日常操作直接执行，其余动作先交模型审查；也可以切到 `ask` 逐条确认，或用 `full-access` 关掉检查。
- **会话**：会话保存在 `~/.fx/sessions/`，`fx -c` 接着上次继续；上下文满了会压缩较早回合，但原文留在磁盘上供代理回查。

## 安装

```bash
curl -fsSL https://fx.sh/setup.sh | bash
```

支持 macOS 与 Linux（x86_64 / arm64），安装器会把 fx 放进 `~/.local/bin`。fx 会在后台检查更新，`fx upgrade` 会立刻装上最新版本；也可以不安装直接在浏览器里[试用 fx](https://fx.sh/try)。运行 `fx doctor` 可以体检你的环境。

## 运行 fx

开始之前，先选一种登录方式：

```bash
fx login                    # Vercel AI Gateway
fx login codex              # ChatGPT 订阅
fx login grok               # Grok 订阅
fx login vercel --api-key   # AI Gateway API 密钥
```

Grok 的模型列表取自订阅的实时目录，因此新支持的模型无需等待 fx 更新。`fx teams` 可以切换网关使用的 Vercel 团队。

> v0.0.18 移除了 `fx setup` 与 `/setup`：改用 `fx login vercel --api-key` 与 `/provider`。旧脚本请一并替换。

在项目目录中运行 fx：

```bash
cd your_project
fx
```

当前目录即成为主工作区。输入提示词，或运行 `/help` 浏览交互式命令；`fx "<prompt>"` 也可以在启动时直接带上第一句话。出问题时先跑 `fx doctor`。

使用 `fx ask` 处理一次性请求：

```bash
fx ask "explain the changes in this repository"
fx ask --json --image shot.png "what is wrong here?"
fx ask --resume "继续上次那个会话"
```

`fx ask` 把答案写到 stdout、进度与诊断写到 stderr，失败时以非零状态退出；`--json` 时最终答案在 `final_output` 里。它默认使用你保存的权限模式（未改过就是 `auto`），只有用户明确要求时才加 `--full-access`。

在 tmux 中，沿用你平常的前缀键切换会话或进入复制模式；fx 在调整终端尺寸时会保留这些视图。

fx 默认以 `auto` 权限模式启动：日常开发操作直接执行，其余调用先交给模型审查，仍未解决的才弹给你确认。审查模型可按供应商配置（网关默认 `openai/gpt-5.6-luna`），或用 `review_model` / `FX_REVIEW_MODEL` 指定。其他模式及持久规则的说明，参见[权限](https://fx.sh/docs/configure-fx/permissions)。

在已保存的会话中，`/permissions remember <allow|deny> <tool-name> <arguments-json>` 会在不执行该操作的情况下，存储一条经过确认的精确规则。`/permissions` 会列出稳定的规则 ID，`/permissions revoke <rule-id>` 即使原工作区或文件状态已发生变化，也能移除已存储的规则；`/allowlist` 用来管理跨项目的持久规则。

## 图片

粘贴图片，或用 `fx ask --image PATH` 附加；也可以让 fx 用 `read_file` 读取 PNG、JPEG、GIF、WebP。文件形式的附件会保留原始图像。每次模型请求前，fx 会检查完整图片数量，只发送放得下的部分：不超过 20 张时每边最多 8000 像素，超过 20 张则降到 2000 像素；单张编码上限 5 MiB。

当文件形式的图片发不出去时，模型会拿到源路径与原因。它可以使用你系统里已有的图片工具（例如 macOS 的 `sips`、Linux 的 `ffmpeg`）另存一份更小的**新**文件，再读取那份副本。fx 不会自动安装图片工具，也不会覆盖原文件。如果没有可用的文件或工具，模型应当先向你索要更小的副本，或在安装软件前征得许可。

## Shell 命令

命令在你的登录 shell（zsh 或 bash）中运行，并应用启动文件，因此别名、函数与 `PATH` 就像在你自己的终端里一样生效。fx 只执行一次启动文件并缓存结果，所以很慢的 `.zshrc` 不会拖慢每一条命令。

- 当 zsh 或 bash 的启动文件（如 `.zshrc`、`.zprofile`、`.bash_profile`、`.bashrc`）变化时，fx 会自动重新加载。改过之后可运行 `/shell reload`。
- 每条命令都从全新环境开始：`cd`、`export` 与 alias 修改不会带到下一条。
- 按目录切换环境的工具（如 direnv、mise hooks）生效的是 fx 捕获启动文件时所在目录的环境，通常就是你的工作区。
- 如果启动文件无法捕获，fx 会提示一次，并对每条命令都执行它们。
- 以 `tty: true` 打开的终端会跑完整的登录 shell，并在 fx 退出时结束。

## 自定义模型连接

在 `~/.fx/settings.json` 中为任意 OpenAI Chat Completions 端点添加具名连接（包括 Ollama 这类本地服务器、OpenRouter 这类网关），然后为某个配置文件或单次调用选择它：

```bash
fx provider local
FX_PROVIDER=openrouter FX_MODEL=openai/gpt-4.1 fx ask "review this change"
```

凭据只从该连接自己的环境变量读取；提交进仓库的项目配置无法定义模型端点。保存的会话拒绝对着已变更的端点或认证身份恢复。

详见[自定义模型连接](https://fx.sh/docs/configure-fx/custom-model-connections)。

## Ultrafast 极速模式

Ultrafast 默认关闭。它会以 `openai.serviceTier: "ultrafast"` 请求 OpenAI 更高价的服务层，仅对网关元数据标明支持 Ultra 的模型生效。`fx status --json` 与 `/status` 中的 `ultrafast_requested` 表示“已请求”，不代表供应商一定按该层提供服务。

在 `~/.fx/settings.json` 中设为配置文件默认值：

```jsonc
{
  "provider": "gateway",
  "models": { "gateway": "openai/gpt-6-astra" },
  "ultrafast_mode": true
}
```

也可以在交互会话、一次性请求或 ACP 中显式使用：

```bash
fx --ultrafast
fx ask --ultrafast "review this change"
fx acp --ultrafast
```

在 shell 中用 `/ultrafast on`、`/ultrafast off` 或 `/ultrafast status`。设置菜单里有 Ultra mode 一行。`FX_ULTRAFAST=1` 与 `--ultrafast` 只对当前进程生效，不会被持久化；`FX_ULTRAFAST=0`、`--no-ultrafast` 与 `/ultrafast off` 显式关闭它。恢复的会话会保留自己保存的请求，除非有更高优先级的显式关闭。

Ultrafast 仅通过 Vercel AI Gateway 的 OpenAI 服务层提供，网关元数据目前标记 Astra 符合条件。fx 不会自动选择 Ultra，切换模型会清掉已有的 Ultra 请求。子代理继承父回合的请求，显式的父级关闭与能力检查会覆盖子级偏好。标题、审阅、压缩等后台调用不使用极速层。

## Gateway 供应商路由

当活动模型经由 Vercel AI Gateway 时，同一个模型往往由多个供应商提供（例如 Anthropic 直连、AWS Bedrock、Google Vertex）。fx 可以告诉网关使用哪些供应商、按什么顺序：

```jsonc
// ~/.fx/settings.json
{
  "provider_order": ["bedrock", "anthropic"], // 先试 Bedrock，再试 Anthropic
  "provider_strict": false                   // true 则限制为只使用这些供应商
}
```

两个键在提交进仓库的项目 `.fx.json` 中同样有效，也可以按次启动时指定：

```bash
fx --provider-order azure,openai --provider-strict
fx ask --provider-order bedrock "review this change"
FX_PROVIDER_ORDER=vertex FX_PROVIDER_STRICT=1 fx
```

slug 是网关侧的供应商标识符（字母、数字、连字符，例如 `anthropic`、`bedrock`、`vertexAnthropic`），列在[模型页](https://vercel.com/ai/gateway/models)上。更高优先级层中空的 `provider_order` 会清掉低优先级层设置的列表。路由只作用于网关请求，自定义模型连接会忽略它。

## 主题

fx 内置 `fx-dark` 与 `fx-light`，并跟随终端的明暗模式。用 `FX_THEME=light` 或 `FX_THEME=dark` 固定某个变体，也可以把 VS Code 格式的主题放到 `~/.fx/themes/<name>.json`，再用 `theme` 设置或 `FX_THEME=<name>` 每次启动时选择。没有显式选择主题时，diff 标记与编辑计数保持单色；选中任意主题后会带上它的 diff 标记颜色。参见[配置](https://fx.sh/docs/configure-fx/configuration)了解全部环境变量。

## 上下文压缩

当会话装满模型上下文时，fx 会压缩它，让工作继续。最新几轮保持不变。每个被压缩的回合都逐字保留你的消息与助手最终回复；会话自身的模型会补一段简短说明，写清助手在中间做了什么，并为每次工具调用写一行：调用是什么由调用本身得出，例如 `shell zig build test (failed, exit 1, 3120 bytes)`，模型再补上为什么用它、看到了什么。模型还会把规则逐字引用、并为事实、决策、状态与开放问题保留编号条目，外加用过的 skills 与 MCP 工具列表。条目从不被重写：后来的条目可以说自己替代了早先的条目，状态条目可以关掉它回答或完成的开放条目。

下次压缩时，再上一次会带 `L2` 这样的 ID 整体保存，代理看到的是模型为所有更早压缩写的简短摘要，以及仍然生效的规则、状态与开放条目，同样逐字保留。无论一个会话经历多少次压缩，更早压缩的回合都留在代理视野之外；只有那些保留的条目会随之增长。在未保存的会话里没有任何东西可以存储，因此更早的压缩会一直留在视野中。

fx 会检查每一条新增说明与条目，并在不删除的前提下标记：没有指明来源、引用了你没写过的话、给出在被压缩的回合与工具调用（以及其后的回合）中找不到的路径、长数字、版本或引用文本、提到不存在的 ID，或把失败的工具调用说成成功；模型跳过的回合，或缺失的更早压缩摘要，会被要求重做一次。只有当被压缩的会话会留下太少空间无法继续时，最长的文本才会被截取首尾，并各自指明保留完整内容的那个已保存回合。

每个被压缩的回合带 `M3` 这样的 ID 逐字保存，每次工具调用连同模型看到的输入与输出、带 `T12` 这样 ID 的独立保存输出句柄，以及每个带 `L2` 这样 ID 的更早压缩。代理可以按文本搜索它们，或用 `read_tool_result` 按 ID 打开；一次搜索还会说明有多少条已保存记录包含它的全部文字，以及哪些最早、哪些最晚。

自动压缩紧跟在对话之后发出，恰好在代理本该发送的位置，并使用相同设置，好让供应商复用已有的缓存。当该请求放不下或失败时，以及当你运行 `/compact` 立即压缩时，fx 会在模型最低推理档位上另发一次请求写出这些回合；单次请求装不下的回合按最旧优先，分成足够多次请求发出。若另一次请求失败或在 AI Gateway 上返回空结果，fx 会换用另一个供应商的模型重试一次。

自动压缩在请求达到模型可用输入的 80% 时开始。把 `~/.fx/settings.json` 中的 `auto_compact_percent` 设为 10 到 80 之间的任何值，或用 `FX_AUTO_COMPACT_PERCENT` 只对单次启动生效：

```jsonc
// ~/.fx/settings.json
{ "auto_compact_percent": 60 }
```

## 子代理

v0.0.17 起，子代理可以和你并排工作：主代理把工作委派出去后会结束自己的回合，等子代理汇报时再开始下一回合。

- 用 <kbd>↓</kbd> 或 <kbd>Ctrl+X</kbd> 打开代理列表，查看、搜索、切换与关闭代理；也可以切到任意子代理观察它、给它发消息、回答它的提问。
- 每个子代理有自己的模型、推理力度、Fast 模式与权限模式，最多可嵌套两层；主代理每回合都能看到自己的子代理，并复用空闲的那些。
- 子代理在列表与 `fx status` 里会标明用途，以及是失败、停止还是在等你。
- `fx sessions --live` 列出打开的会话及其子代理；`fx session <id>/<agent>` 读取某个子代理的对话，`--tail <n>` 只看最后几轮。
- `fx --instances <n>` 与 `/launch` 可以在同一个窗口里跑多个 fx 实例。

**Agent 配置**：在 `~/.fx/agents` 或 `.fx/agents` 里定义代理配置，可设置它的工具、MCP 服务器、模型与提示词；用 `fx --profile <name>` 在某个配置下启动一个会话。

## 会话

- 会话保存在 `~/.fx/sessions/`，`fx -c` 继续当前工作区记住的会话，`-r` / `--resume` 是选择会话的简写，`fx sessions --live --json` 会给出持有会话的进程 ID。
- `fx session fork <last|id>`（会话内 `/fork`）会在某个提示词之前分叉出一个新会话，原会话继续运行。
- `fx sessions ls` 与 `fx models ls` 是这两个列表命令的新名字，旧写法仍然可用。
- 崩溃、panic 或段错误时，fx 会把崩溃报告写到 `~/.fx/diagnostics/last-crash.jsonl`；崩溃或关窗后重开会话，被打断的请求会重新发送。
- `FX_HOME` 可以把配置目录从 `~/.fx` 挪到别处。

## Token Pass 与额度

Vercel Token Pass 现在是 fx 的一等公民：Token Pass 的模型排在选择器最前面，`/credits` 与 `fx credits` 显示你的额度与重置日期，Token Pass 会话的标题、图片与 auto 模式审查也走 Token Pass 模型。登录时，如果团队还没有 Token Pass，fx 会直接提示开通。

## 嵌入 fx

fx 可构建为原生二进制文件或 WebAssembly。嵌入 fx 的应用可以提供网络传输、会话存储、配置、权限处理以及终端 I/O。

| 接入面 | 用途 |
| --- | --- |
| `fx acp` | 将原生代理连接到编辑器及其他 Agent Client Protocol 客户端。 |
| `createFxAgent()` | 借助 `fx-core.wasm` 将代理核心嵌入 JavaScript 宿主环境。 |
| `createFxTerminal()` | 借助 `fx-term.wasm` 嵌入交互式终端。 |

ACP 客户端可以让自己的 MCP 工具在每个回合保持加载、引导正在运行的回合、提供会话系统提示、通过 ACP 连接提供 MCP 服务器，并为每个会话选择工作区。参见 [ACP 文档](https://fx.sh/docs/using-fx/acp)。

SDK 已发布到 npm，名为 [libfx](https://www.npmjs.com/package/libfx)。参见 [libfx 文档](https://fx.sh/docs/lib) 以及可运行的 [Node.js、浏览器、Next.js 与 Nuxt 示例](https://fx.sh/docs/lib/examples)。WebAssembly SDK 目前为实验性。

## 连接你的 Slack 账号

在 fx 会话中运行 `/mcp add slack`，或在终端里运行 `fx mcp add slack`。

该命令把 Slack 的 MCP URL 与公开的 fx Client ID 保存到你的配置文件，打开 fx.sh 授权流程，并在你同意后连接 Slack。授权期间需保持 fx 运行，并在同一台电脑上用浏览器完成。会话内不需要重启，Slack 的工具立刻可用。`/mcp` 的 **Servers** 页签也提供 **Add Slack**（按 `s`）。

你不需要编辑 `~/.fx/mcp.json`，也不需要运行 `fx slack install` 来连接个人账号。工作区应用审批仍可能需要。连接成功后 fx 会提示 `Slack connected. You can now use Slack.`。

再次运行该命令会复用已有的可用连接，或补上缺失的授权。它会恢复缺失的 fx Client ID，并保留其他服务器、超时与显式 scope 覆盖。Slack 端点、Client ID 或认证配置冲突时会停止设置并给出指引，而不是被覆盖。用 `/mcp auth slack --open` 为已有配置重新授权；移除并重新添加 fx 预设可以恢复其配置，但不会吊销凭据。用 `/mcp logout slack` 退出登录。

## Slack 工作区安装

运行 `fx slack install` 在已配置的 Vercel Slack 工作区中安装 fx 机器人。保持命令运行，并在同一台电脑上用浏览器完成 Slack 授权。fx.sh 上的 HTTPS 回调把授权结果交回 CLI；PKCE 的 state 与 verifier 只存在于内存中。配套的 Web 桥接必须先部署并配置好。

CLI 保存安装后，浏览器会返回 fx.sh 的确认页。该命令退出后可以关掉或刷新这个标签页。

`fx slack status --json` 在不包含令牌的前提下报告本地安装元数据。纯文本输出省略 Slack ID，并把过期时间显示为可读的 UTC 日期时间；JSON 输出保留 ID 与 Unix 时间戳以便脚本使用。

`fx slack refresh` 在需要时轮换本地机器人凭据。凭据存放在仅所有者可读的文件 `~/.fx/slack/installation.json`，不会创建任何托管数据库或后台刷新服务。刷新令牌过期需要重新安装。

这项工作区操作与每位员工的 MCP 用户授权是两回事。员工用 fx 会话中的 `/mcp add slack`（或终端里的 `fx mcp add slack`）连接自己的账号。

对于 `https://mcp.slack.com/mcp`，CLI 通过公开的 Client ID 识别 fx 应用，并使用 HTTPS 回调完成个人登录。修改该 Client ID 需要更新 CLI。OAuth 使用 Slack 公布的资源规范形式 `https://mcp.slack.com/`，而 MCP 传输仍是 `https://mcp.slack.com/mcp`。首次登录与重新授权都会向 fx.sh 请求完整的共享 `user_scopes` 列表。若本地配置了 `scopes`，它必须包含每一个共享 scope，多余的本地 scope 不会被请求。更窄或显式为空的列表会在打开浏览器前停止授权，配置与已存凭据保持不变。

保存的 scope、Slack 公布的能力与 scope 挑战都不能扩大这一请求。共享列表包含 fx 配置且由 Slack MCP 公布的九个个人 scope；要更改它需要有意识地更新配置，并取得必要的 Slack 审批。这不会吊销已签发令牌上的权限，也不改变令牌刷新行为。

其他 MCP 供应商与不同的 Slack 应用 Client ID 会保留各自直接回调的行为，不联系 fx.sh。fx 应用授权需要 fx.sh 可用；元数据端点不可用时返回 `SlackBridgeUnavailable`。发布 CLI 前先部署 Web 个人授权路由与 scope 元数据。

共享 scope 缺失或无效时会停止授权，而不是回退到 Slack 更宽的能力。旧客户端升级前，请保留已注册的 localhost 回调。Slack 工作区审批要求对个人授权同样适用。

机器人安装并不保证 Slack 会显示可悬浮的 “Sent using @fx” 归属；那需要实际发一条消息来验证。

## 扩展 fx

fx 会加载这些扩展：

- **Skills**：从 `.fx/skills`、`~/.fx/skills`，以及其他代理使用的目录（如 `.claude/skills`、`.agents/skills`）读取。模型只看到每个技能的名称与描述，需要时才读完整指令，因此装了很多技能也不占上下文（[skills](https://fx.sh/docs/capabilities/skills)）。
- **MCP 服务器**：`/mcp add slack` 一条命令配好 Slack，`fx mcp` 在终端里管理服务器。服务器的工具 schema 只在模型查找时才加载（[MCP](https://fx.sh/docs/capabilities/mcp)）。同一配置文件里的 fx 会话共享同一个 stdio MCP 服务器，10 分钟没有调用就停掉，下次调用再启动；`"shared": false` 可以保持每会话一份。`fx mcp call TOOL` 能从 shell 命令里直接调用 MCP 工具。
- **项目指令**：fx 遵循项目里的 `AGENTS.md`、覆盖子目录的嵌套 `AGENTS.md`，以及跨项目的 `~/.fx/AGENTS.md`（[project instructions](https://fx.sh/docs/configure-fx/project-instructions)）。

v0.0.17 用统一的 `toolbox` 工具取代了 `skill`、`capability_search` 与 `mcp_select_tool`，于是每次请求发送的工具集都一致，提示缓存命中率从 61.3% 升到 82.0%。

项目级指令文件可在其作用域内相互链接；只读的工作区或兼容性 skill 目录可在其所属工作区或 home 目录内链接；受管理的 skills、`SKILL.md` 文件、资源以及转义链接保持 no-follow（不跟随）。`fx status` 与 `fx doctor` 会在未启动服务器的情况下，报告无效的受信任 MCP 配置。

## 配置与脚本化

- `fx config` 列出、读取与修改设置；`fx ask --config key=value` 只对一次请求覆盖某个设置。
- `fx completion bash|zsh|fish` 输出补全脚本。
- `fx status --json` 给出配置与运行时信息，`fx doctor --json` 给出健康检查；两者都不会改动你的环境。
- 想学 fx 的代理可以直接读 [fx.sh/llms.txt](https://fx.sh/llms.txt) 或整本 [llms-full.txt](https://fx.sh/llms-full.txt)，任意文档 URL 加上 `.md` 就是该页的 Markdown。
- 每回合按 <kbd>Ctrl+T</kbd> 循环切换推理力度；设置里 `statusLine` / `notifications` 已改名为 `status_line` / `sound`。

## 文档

阅读 [fx 文档](https://fx.sh/docs)。代理可以在任意页面 URL 后加 `.md` 读取 Markdown 版本，或获取 [llms-full.txt](https://fx.sh/llms-full.txt) 把全部内容放在一个文件里。

## 从源码构建

构建 fx 需要 [Zig 0.17.1](https://ziglang.org/download/)：

```bash
git clone https://github.com/vercel-labs/fx.git
cd fx
zig build
./zig-out/bin/fx
```

请用刚构建出来的 `./zig-out/bin/fx` 测试改动，因为 `PATH` 上的 `fx` 可能是旧版本。`zig build test` 跑单元测试；[`tests/e2e/`](https://github.com/vercel-labs/fx/tree/main/tests/e2e) 里的端到端测试通过 tmux 驱动构建出的二进制，需要 [Bun](https://bun.sh)。开发与贡献指南参见 [CONTRIBUTING.md](https://github.com/vercel-labs/fx/blob/main/CONTRIBUTING.md)。

## 本页对应的版本变化（v0.0.14 → v0.0.18）

- **v0.0.18**：子代理更可靠；工具视图改版，每次调用一行；供应商可以压缩长对话；回复按词流式格式化；配置了 MCP 服务器时 shell 命令快 3.1–4.8×。**破坏性变更**：移除 `fx setup` / `/setup`；`fx mcp --profile` 与 `/allowlist user|local` 移除（改用 `--global`、`global`、`workspace`）；不再读取 `statusLine` 与 `notifications`（改名为 `status_line` 与 `sound`）；`"*": "deny"` 与 `web_fetch` 的 `deny` / `ask` 现在作用于每一次 `web_fetch`；ACP 把内容过滤拦截的请求以 `stopReason: "refused"` 结束。
- **v0.0.17**：子代理与你并排工作、可切换可对话、可嵌套两层；Token Pass 成为一等公民；`toolbox` 取代三个工具后工具定义小 48.0%、后续输入 82.0% 命中提示缓存；`fx config`、`fx completion`、`fx --instances`、`fx mcp call`、缓存保温、`FX_HOME` 与 Ctrl+T 切换推理力度等一大批 CLI 能力。
- **v0.0.16**：token 用量少 41%，CLI 体积小 2.8%，libfx npm 下载体积小约 60%，可编辑最大 16 MiB 的文件。
- **v0.0.15**：长对话内存占用降 70%；模型目录无需重启即可更新；会话存储更精简，恢复快 18%；新增 `/fork`。
- **v0.0.14**：libfx 开箱即持久化，本地 / Vercel / 自建同一套 API；ChatGPT 或 Grok 订阅也能驱动云端代理；fx 迁到 Zig 0.17。

## 安全

请通过[联系页面](https://fx.sh/contact)报告安全漏洞，而不是公开 issue。

## 许可证

[Apache-2.0](https://github.com/vercel-labs/fx/blob/main/LICENSE)

第三方许可证与归属声明列于
[THIRD_PARTY_NOTICES.md](https://github.com/vercel-labs/fx/blob/main/THIRD_PARTY_NOTICES.md)。

## 致谢

界面音效来自 [cuelume](https://github.com/Danilaa1/cuelume)。