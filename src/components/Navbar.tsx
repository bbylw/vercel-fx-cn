import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FxMark, GithubIcon } from "./Icons";

const LINKS = [
  { href: "#features", label: "特性" },
  { href: "#quickstart", label: "快速开始" },
  { href: "#capabilities", label: "扩展" },
  { href: "#models", label: "模型" },
  { href: "#context", label: "上下文" },
  { href: "#embed", label: "嵌入" },
  { href: "#security", label: "安全" },
  { href: "#cheatsheet", label: "速查" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <FxMark className="h-8 w-8 text-ink transition-transform duration-300 group-hover:rotate-[8deg]" />
          <span className="text-[15px] font-semibold tracking-tight">
            fx
            <span className="ml-2 hidden text-xs font-normal text-ink-3 sm:inline">
              原生 coding agent
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-[13.5px] text-ink-2 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/vercel-labs/fx"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-[13px] font-medium text-ink-2 transition-all hover:border-line-2 hover:text-ink sm:flex"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="font-mono text-xs">Apache-2.0</span>
          </a>
          <a
            href="#quickstart"
            className="btn-primary hidden rounded-lg bg-accent px-4 py-2 text-[13px] font-semibold text-bg transition-transform hover:scale-[1.03] sm:block"
          >
            开始使用
          </a>
          <button
            className="rounded-lg border border-line p-2 text-ink-2 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="切换菜单"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 px-5 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-ink-2 transition-colors hover:bg-surface hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://github.com/vercel-labs/fx"
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-ink-2 transition-colors hover:bg-surface hover:text-ink"
            >
              <GithubIcon className="h-4 w-4" /> GitHub · Apache-2.0
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
