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

# fx

fx 是一个用 Zig 编写的极简原生 coding agent CLI，但开箱即用。它只有一个原生二进制，没有运行时需要安装，因此在你的笔记本、CI 与 agent 沙箱里表现一致。

它的输出形态更接近 Unix shell 而不是 IDE：对话打印进终端的 scrollback，而不是占满整个屏幕。

fx 生来就被设计成可嵌入、可扩展：脚本用 `fx ask` 调用它，编辑器通过 Agent Client Protocol（ACP）连接，JavaScript 应用则通过 [libfx](sdk/README.md) 运行同一个 agent 核心并挂上自己的工具。skills、MCP 服务器与项目的 `AGENTS.md` 会为它补充知识与能力。

<p>
  <a href="https://vercel.com/labs#labs-products"><img alt="Vercel Labs Product" src="https://img.shields.io/badge/LABS-PRODUCT-0a0a0a.svg?style=for-the-badge&amp;logo=Vercel&amp;labelColor=000000" height="28"></a>
  <a href="https://github.com/vercel-labs/fx/releases/latest"><img alt="fx CLI release" src="https://img.shields.io/github/v/release/vercel-labs/fx.svg?style=for-the-badge&amp;labelColor=000000&amp;label=release" height="28"></a>
  <a href="https://github.com/vercel-labs/fx/blob/main/LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/github/license/vercel-labs/fx.svg?style=for-the-badge&amp;labelColor=000000&amp;label=license" height="28"></a>
</p>

## 主要特性

- **小而快**：上游 CI 会拦住任何一条基准命令（如 `fx help`、`fx status --json`）在 Linux 上超过 2 ms 的提交（[benchmarks](benchmarks/)）。Apple silicon 的稳定版还要满足固定的体积上限。
- **内置工具**：查找、读取、编辑文件，运行 shell 命令，搜索网页与读取 URL，把工作委派给 subagent；开发服务器或文件监听可以边跑边用（[tools](https://fx.sh/docs/capabilities/tools)）。
- **模型自由**：登录 Vercel AI Gateway，使用 Google AI Ultra 套餐或 Gemini API 密钥，使用 ChatGPT / Grok 订阅，或接任意 OpenAI 兼容的 Chat Completions 端点（Ollama、OpenRouter……）（[自定义模型连接](https://fx.sh/docs/configure-fx/custom-model-connections)）。
- **内联输出**：对话像普通命令的输出一样留在 scrollback 里，可滚动、可搜索、可复制，tmux 的按键绑定与复制模式照常可用。支持 [Program Status Protocol](https://www.superlogical.com/rex/docs/build/program-status) 的终端还能显示 fx 是在忙碌还是在等你。
- **你自己的 shell**：命令跑在你的登录 shell 里，别名、函数与 `PATH` 都如常生效。fx 只执行一次启动文件并复用结果，直到其中某个文件变化，所以很慢的 `.zshrc` 不会拖慢每一条命令。命令的环境里还会带上 `AI_AGENT=fx`，方便开发工具识别 fx。
- **权限**：默认 `auto` 模式会直接执行日常操作，例如编辑项目文件与运行测试。其余动作先交给模型检查，确认没有提示词注入或恶意行为；检查发现问题时 fx 会扣住该动作。切到 `ask` 可以逐条确认，或切到 `full-access` 关掉检查（[permissions](https://fx.sh/docs/configure-fx/permissions)）。
- **会话**：会话保存在 `~/.fx/sessions/`，`fx -c` 接着项目里上次的会话继续。你在输入框里打了但没发送的文字会在停止输入片刻后保存，崩溃、重启或关窗后都会回来。上下文装满模型窗口时，fx 会压缩较早回合，但完整原文留在磁盘上供 agent 回查（[sessions](https://fx.sh/docs/using-fx/sessions)）。

## 安装

```bash
curl -fsSL https://fx.sh/setup.sh | bash
```

fx 支持 macOS 与 Linux（x86_64 / arm64）。安装器会把它放进 `~/.local/bin`。fx 会在后台检查更新，`fx upgrade` 会立刻装上最新版本。[CHANGELOG.md](CHANGELOG.md) 列出了每个版本的改动；也可以不安装直接在浏览器里[试用 fx](https://fx.sh/try)。

## 快速开始

选一种方式登录：

```bash
fx login                    # 选择供应商
fx login vercel             # Vercel AI Gateway
fx login vercel --api-key   # AI Gateway API 密钥
fx login google             # Google AI Ultra 套餐
fx login google --api-key   # Gemini API 密钥
fx login codex              # ChatGPT 订阅
fx login grok               # Grok 订阅
```

然后打开一个项目并启动 fx：

```bash
cd your-project
fx
```

输入你想做的事，按回车。`/help` 列出斜杠命令。如果哪里不对，运行 `fx doctor --all` 检查环境，或指定某一项，例如 `fx doctor mcp`。

要发一次不带交互 shell 的请求，用 `fx ask`。脚本需要读取结果时加上 `--json`：

```bash
fx ask "explain the changes in this repository"
fx ask --json "summarize the failing tests" | jq -r .final_output
```

## 嵌入与扩展

| 接入面 | 用途 |
| --- | --- |
| `fx ask` | 从脚本或 CI 任务发起一次请求。`--json` 返回结构化输出，`--resume` 继续已保存的会话。 |
| `fx acp` | 编辑器及其他 [Agent Client Protocol](https://fx.sh/docs/using-fx/acp) 客户端，走 stdio。 |
| [libfx](https://www.npmjs.com/package/libfx) | 作为 JavaScript 库的 agent 核心，提供原生 Node.js 插件与 WebAssembly 两种构建。`createFxAgent()` 用你自己的工具、MCP 客户端与 skills 运行 agent；`createFxTerminal()` 嵌入 fx 终端。 |

[libfx README](sdk/README.md) 与 [libfx 文档](https://fx.sh/docs/lib) 讲清了 API。WebAssembly 构建目前为实验性。

CLI 还会加载这些扩展：

- **Skills**：fx 从 `.fx/skills` 与 `~/.fx/skills`，以及 [Agent Skills](https://agentskills.io) 标准的共享目录 `.agents/skills` 与 `~/.agents/skills` 读取 skills。fx 不读取其他工具的目录，例如 `.claude/skills`。模型只看到每个技能的名称与描述，需要时才读完整指令，因此装了很多技能也不占多少上下文（[skills](https://fx.sh/docs/capabilities/skills)）。
- **MCP 服务器**：`/mcp add slack` 一条命令配好 Slack，`fx mcp` 在终端里管理服务器。服务器的工具 schema 只在模型查找时才加载（[MCP](https://fx.sh/docs/capabilities/mcp)）。
- **项目指令**：fx 遵循项目里的 `AGENTS.md`、覆盖子目录的嵌套 `AGENTS.md`，以及跨项目的 `~/.fx/AGENTS.md`（[project instructions](https://fx.sh/docs/configure-fx/project-instructions)）。

## 示例

[`examples/`](examples) 里有一些小型 libfx 应用，用 AI Gateway API 密钥即可运行：

- [`node-chat`](examples/node-chat)：带流式回复的终端聊天。
- [`browser-agent`](examples/browser-agent)：普通 HTML 表单背后的 WebAssembly agent。
- [`nextjs-agent`](examples/nextjs-agent)：带流式 route handler 的 Next.js App Router 表单。
- [`nuxt-agent`](examples/nuxt-agent)：Nuxt 里的同样思路，用 Nitro 路由。

## 文档

[fx.sh/docs](https://fx.sh/docs) 上的手册涵盖模型、权限、配置、skills、MCP、会话，以及每条 CLI 与斜杠命令。

## 给 coding agent 读

要学习 fx，可以把手册当 Markdown 读。[fx.sh/llms.txt](https://fx.sh/llms.txt) 索引每一页，[fx.sh/llms-full.txt](https://fx.sh/llms-full.txt) 把整本手册放进一个文件，任意文档 URL 加上 `.md` 就是该页的 Markdown。想知道已安装版本的参数，运行 `fx <command> --help`。

要从自己的工具里调用 fx，用 `fx ask`。它从参数或 stdin 接收提示词，把结果写到 stdout、进度与诊断写到 stderr，请求失败时以非零状态退出。加 `--json` 时，最终答案在 `final_output` 里。

要检查用户的设置，运行 `fx status --json` 获取配置与运行时信息，或运行 `fx doctor --all --json` 做健康检查。两者都不会改动设置。

`fx ask` 使用用户保存的权限模式（未改过就是 `auto`）。只在用户要求时才传 `--full-access`，因为它会关掉 fx 的权限检查。

要修改 fx 本身，先读 [AGENTS.md](AGENTS.md)，再按[参与贡献](#参与贡献)里的说明构建并验证改动。

## 反馈

在 fx 里运行 `/feedback` 打开反馈表单，或[开一个 issue](https://github.com/vercel-labs/fx/issues/new/choose)。如果终端里看起来不对，`/trace` 会生成一份私有诊断 trace，可从 [fx.sh/share](https://fx.sh/share) 分享链接（[分享反馈](https://fx.sh/docs/using-fx/share-feedback)）。

## 参与贡献

构建 fx 需要 [Zig 0.17.1](https://ziglang.org/download/)：

```bash
git clone https://github.com/vercel-labs/fx.git
cd fx
zig build
./zig-out/bin/fx
```

请用刚构建出来的 `./zig-out/bin/fx` 测试改动，因为 `PATH` 上的 `fx` 可能是旧版本。

Google AI Ultra 套餐登录使用 fx 自己的 Google OAuth client。fx 的 fork 与再分发版本必须注册自己的 Google OAuth client，不能复用 fx 的。Google 只会在批准新 client 后为它开通套餐登录；Gemini API 密钥在任何构建上都能用。[CONTRIBUTING.md](CONTRIBUTING.md#set-up-a-checkout) 说明了 client 放在哪里。

`zig build test` 跑单元测试，测试文件与它覆盖的代码放在一起。[`tests/e2e/`](tests/e2e) 里的端到端测试通过 tmux 驱动构建出的二进制，需要 [Bun](https://bun.sh)。

源码结构如下：

```text
fx/
├── src/
│   ├── main.zig     把所有部分接起来的入口
│   ├── core/        agent loop、会话、配置、权限、MCP、skills
│   ├── builtins/    内置工具规格、供应商与系统提示
│   ├── tools/       内置工具：文件、shell、网页、skills、subagents
│   ├── ui/          终端渲染与输入
│   ├── gateway/     模型供应商传输
│   ├── mcp/         MCP 引擎
│   └── acp/         Agent Client Protocol 服务器
├── sdk/             libfx，JavaScript 库
├── tests/           端到端测试与模型评测
└── benchmarks/      启动、内存与延迟基准
```

开 pull request 前先读 [CONTRIBUTING.md](CONTRIBUTING.md)。它涵盖验证、CI 与 PR 标签。如果有 coding agent 在帮你，请让它读[给 coding agent 读](#给-coding-agent-读)。

## 安全

请通过[联系页面](https://fx.sh/contact)报告安全漏洞，而不是公开 issue。

## 许可证

[Apache-2.0](LICENSE)。第三方许可证与归属声明列于
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 致谢

界面音效来自 [cuelume](https://github.com/Danilaa1/cuelume)。
