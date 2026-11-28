import { useEffect, useRef, useState } from "react";

type Line =
  | { id: number; kind: "prompt"; text: string }
  | { id: number; kind: "tool"; ok: boolean; text: string; detail: string }
  | { id: number; kind: "warn"; text: string }
  | { id: number; kind: "choices" }
  | { id: number; kind: "reply"; text: string };

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type NewLine = DistributiveOmit<Line, "id">;

type Step =
  | { kind: "type"; text: string }
  | { kind: "push"; line: NewLine; wait?: number }
  | { kind: "hold"; ms: number };

const SCRIPT: Step[] = [
  { kind: "type", text: "阅读 src/ 并解释请求是如何路由的" },
  { kind: "push", line: { kind: "tool", ok: true, text: "read src/router.ts", detail: "8.4 kB" } },
  { kind: "push", line: { kind: "tool", ok: true, text: "read src/middleware/auth.ts", detail: "3.1 kB" } },
  { kind: "push", line: { kind: "tool", ok: true, text: 'grep "route("', detail: "12 处匹配" } },
  {
    kind: "push",
    line: {
      kind: "reply",
      text: "请求先经 auth 中间件校验令牌，再由 router.ts 中的路由表分发到对应 handler；未匹配路径落入 404 兜底。",
    },
    wait: 500,
  },
  { kind: "type", text: "为错误路径补一个测试，并运行测试套件" },
  { kind: "push", line: { kind: "tool", ok: true, text: "read src/router.test.ts", detail: "2.2 kB" } },
  { kind: "push", line: { kind: "tool", ok: true, text: "edit src/router.test.ts", detail: "+14 −0" } },
  { kind: "push", line: { kind: "warn", text: "shell bun test — 非常规命令，auto 审查通过，等待确认" } },
  { kind: "push", line: { kind: "choices" } },
  { kind: "push", line: { kind: "tool", ok: true, text: "bun test", detail: "25 passed · 312 ms" }, wait: 900 },
  { kind: "hold", ms: 5200 },
];

function ToolLine({ line }: { line: Extract<Line, { kind: "tool" }> }) {
  return (
    <div className="flex items-baseline gap-2 pl-1">
      <span className={line.ok ? "text-accent" : "text-red"}>✓</span>
      <span className="text-ink-2">{line.text}</span>
      <span className="text-ink-3">{line.detail}</span>
    </div>
  );
}

function LineView({ line }: { line: Line }) {
  switch (line.kind) {
    case "prompt":
      return (
        <div className="flex gap-2">
          <span className="shrink-0 text-accent">&gt;</span>
          <span className="text-ink">{line.text}</span>
        </div>
      );
    case "tool":
      return <ToolLine line={line} />;
    case "warn":
      return (
        <div className="flex gap-2 pl-1">
          <span className="shrink-0 text-amber">⚠</span>
          <span className="text-amber/90">{line.text}</span>
        </div>
      );
    case "choices":
      return (
        <div className="flex flex-wrap items-center gap-2 pl-1">
          <span className="rounded border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mono text-[11px] text-accent">
            y
          </span>
          <span className="text-xs text-ink-3">仅此一次</span>
          <span className="rounded border border-line-2 px-1.5 py-0.5 font-mono text-[11px] text-ink-3">
            a
          </span>
          <span className="text-xs text-ink-3">会话内不再询问</span>
          <span className="rounded border border-line-2 px-1.5 py-0.5 font-mono text-[11px] text-ink-3">
            n
          </span>
          <span className="text-xs text-ink-3">拒绝</span>
        </div>
      );
    case "reply":
      return (
        <div className="border-l-2 border-accent/30 pl-3 text-ink-2">{line.text}</div>
      );
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const idRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const timers = new Set<number>();
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          resolve();
        }, ms);
        timers.add(id);
      });

    async function run() {
      await sleep(900);
      while (!cancelled) {
        setLines([]);
        setTyping(null);
        for (const step of SCRIPT) {
          if (cancelled) return;
          if (step.kind === "type") {
            for (let i = 1; i <= step.text.length; i++) {
              if (cancelled) return;
              setTyping(step.text.slice(0, i));
              await sleep(34 + Math.random() * 46);
            }
            const text = step.text;
            setLines((prev) => [...prev, { id: ++idRef.current, kind: "prompt", text }]);
            setTyping(null);
            await sleep(420);
          } else if (step.kind === "push") {
            await sleep(step.wait ?? 460);
            if (cancelled) return;
            const line = step.line;
            setLines((prev) => [...prev, { ...line, id: ++idRef.current } as Line]);
            await sleep(160);
          } else {
            await sleep(step.ms);
          }
        }
      }
    }

    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="term-shadow overflow-hidden rounded-xl bg-surface/90 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line bg-bg-2/80 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-ink-3">fx — ~/my-project</span>
        <span className="ml-auto hidden font-mono text-[11px] text-ink-3 sm:block">
          <span className="text-accent">auto</span> · grok-4.7
        </span>
      </div>

      <div className="flex min-h-[340px] flex-col gap-2.5 px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:min-h-[300px] sm:px-5 sm:text-[13px]">
        {lines.map((line) => (
          <div key={line.id} className="term-line">
            <LineView line={line} />
          </div>
        ))}
        <div className="flex gap-2">
          {typing !== null ? (
            <>
              <span className="shrink-0 text-accent">&gt;</span>
              <span className="caret text-ink">{typing}</span>
            </>
          ) : (
            <>
              <span className="text-accent">&gt;</span>
              <span className="caret text-ink">&nbsp;</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-ink-3 sm:px-5">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent" />
          会话进行中
        </span>
        <span>esc 中断 · ctrl+o 回顾 · ctrl+p 换模型</span>
      </div>
    </div>
  );
}
