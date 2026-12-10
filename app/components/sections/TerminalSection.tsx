"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { useInView, useReducedMotion } from "framer-motion";
import type { Project } from "@/app/lib/projects";
import CopyButton from "../utils/CopyButton";

/* Output mirrors app/api/cli/* and /tea verbatim — no invented facts. */

type Tone = "head" | "key" | "muted" | "accent" | "link";
type Line = { text: string; tone?: Tone; href?: string };
type Entry = { id: number; cmd: string | null; lines: Line[] };

const TONE_CLASS: Record<Tone, string> = {
  head: "font-bold text-[var(--foreground)]",
  key: "text-[var(--accent-3)]",
  muted: "text-[var(--muted)]",
  accent: "text-[var(--accent)]",
  link: "text-[var(--accent-2)] underline underline-offset-4",
};

const CUP = `      ~   ~   ~
     (   )   (
    .-----------.
    |  EARL     ||
    |  GREY     ||
    |  96°C     ||
     \\         //
      '-------'
        |___|`;

const CAT = [
  "    /\\_/\\",
  "   ( o.o )",
  "    > ^ <",
].join("\n");

const COMMANDS = ["whoami", "projects", "contact", "tea", "cat", "help", "clear"];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const BOOT: Entry = {
  id: 0,
  cmd: null,
  lines: [
    { text: "guest session opened. type a command or pick one below. the cat is watching.", tone: "muted" },
  ],
};

const TerminalSection = ({ projects }: { projects: Project[] }) => {
  const reduce = useReducedMotion();
  const [log, setLog] = useState<Entry[]>([BOOT]);
  const [typing, setTyping] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const runId = useRef(0);
  const started = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  const outputFor = useCallback(
    (cmd: string): Line[] => {
      switch (cmd) {
        case "whoami":
          return [
            { text: "I'm Ishaan Jindal. I build terminals, apps, and the systems under them.", tone: "head" },
            { text: "Location   India", tone: "key" },
            { text: "Stack      Go · TypeScript · Docker · Kubernetes · Terraform", tone: "key" },
            { text: "Focus      I build tools end to end: UI, API, and infrastructure", tone: "key" },
            { text: "Status     ● Open to internships & interesting problems", tone: "link" },
          ];
        case "projects":
          return [
            { text: `Projects — ${String(projects.length).padStart(2, "0")} indexed`, tone: "head" },
            ...projects.flatMap((p) => [
              {
                text: `${p.asciiLabel} ${p.title} — ${p.shortTitle}`,
                href: `/projects/${p.id}`,
              },
              { text: `    ${p.stack.join(" · ")}`, tone: "muted" as Tone },
            ]),
          ];
        case "contact":
          return [
            { text: "Contact", tone: "head" },
            { text: "I'm open to internships, collaborations, and problems" },
            { text: "more interesting than they look." },
            { text: "Email      ishaanjindal2006@gmail.com", tone: "link" },
            { text: "GitHub     https://github.com/ishaan-jindal", tone: "link" },
            { text: "LinkedIn   https://linkedin.com/in/jindal-ishaan", tone: "link" },
            { text: "X          https://x.com/Ishaan1899", tone: "link" },
            { text: "I read every email. The cat filters the spam.", tone: "muted" },
          ];
        case "tea":
          return [
            ...CUP.split("\n").map((text) => ({ text })),
            { text: "house rules —", tone: "muted" },
            { text: "01 / earl grey. no sugar. ever.", tone: "muted" },
            { text: "02 / tabs over spaces. fight us.", tone: "muted" },
            { text: "03 / ship it, then steep it.", tone: "muted" },
            { text: "04 / do not wake the cat.", tone: "muted" },
            { text: "→ /tea — the steep timer lives there", tone: "link" },
          ];
        case "cat":
          return [
            ...CAT.split("\n").map((text) => ({ text })),
            { text: "the house cat. nine lives, one deploy pipeline.", tone: "muted" },
          ];
        case "help":
          return [
            { text: "available commands:", tone: "head" },
            { text: "  whoami    who runs this thing", tone: "muted" },
            { text: "  projects  the indexed build list", tone: "muted" },
            { text: "  contact   reach out directly", tone: "muted" },
            { text: "  tea       brew a cup, read the house rules", tone: "muted" },
            { text: "  cat       wake the house cat", tone: "muted" },
            { text: "  clear     wipe the transcript", tone: "muted" },
            { text: "the real thing: curl https://ishaanjindal.tech", tone: "accent" },
          ];
        default:
          return [
            { text: `sh: command not found: ${cmd} — try help`, tone: "accent" },
          ];
      }
    },
    [projects]
  );

  const run = useCallback(
    async (raw: string) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      const id = ++runId.current;
      if (cmd === "clear") {
        setTyping(null);
        setLog([]);
        return;
      }
      const lines = outputFor(cmd);
      // Reduced motion: print the whole answer at once, no typing.
      if (reduce) {
        setLog((l) => [...l, { id, cmd, lines }]);
        return;
      }
      for (let i = 1; i <= cmd.length; i++) {
        if (runId.current !== id) return;
        setTyping(cmd.slice(0, i));
        await sleep(26);
      }
      if (runId.current !== id) return;
      setTyping(null);
      setLog((l) => [...l, { id, cmd, lines: [] }]);
      for (let i = 0; i < lines.length; i++) {
        if (runId.current !== id) return;
        await sleep(34);
        setLog((l) =>
          l.map((e) => (e.id === id ? { ...e, lines: lines.slice(0, i + 1) } : e))
        );
      }
    },
    [outputFor, reduce]
  );

  // Shell niceties: history, ^L, tab completion.
  const execute = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      if (!cmd) return;
      setHistory((h) => [...h, cmd]);
      setHistoryIndex(-1);
      run(cmd);
    },
    [run]
  );

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      if (history[next] !== undefined) {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const prefix = input.trim().toLowerCase();
      const match = COMMANDS.find((c) => c.startsWith(prefix));
      if (match) setInput(match);
    } else if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      setTyping(null);
      setLog([]);
    }
  };

  // First scroll into view: play `whoami` once.
  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      run("whoami");
    }
  }, [inView, run]);

  // Cancel any in-flight typing on unmount.
  useEffect(() => () => void ++runId.current, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, typing]);

  return (
    <div ref={sectionRef}>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <p className="eyebrow">
            <span className="text-[var(--accent)]">03</span> / 06
          </p>
          <h2 className="section-title mt-4">
            The
            <br />
            terminal
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-[var(--soft)] lg:text-right">
          The same words this site answers with when you curl it. Pick a
          command — or type your own.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
        {/* Window */}
        <div
          role="region"
          aria-label="Interactive terminal"
          className="border border-[var(--border-strong)] bg-[rgba(0,0,0,0.35)]"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-5">
            <span className="min-w-0 truncate font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              guest@ishaanjindal.tech: ~
              <span className="hidden sm:inline"> — 80×24</span>
            </span>
            <span className="ml-3 shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--accent-2)]">
              ● session
            </span>
          </div>

          <div
            ref={scrollRef}
            role="log"
            aria-live="off"
            aria-label="Command output"
            className="h-[22rem] overflow-y-auto px-4 py-4 font-mono text-xs leading-6 sm:h-[24rem] sm:px-5"
          >
            {log.map((entry) => (
              <div key={entry.id} className="mb-3">
                {entry.cmd && (
                  <p className="whitespace-pre-wrap break-words text-[var(--foreground)]">
                    <span className="text-[var(--accent)]">$ </span>
                    {entry.cmd}
                  </p>
                )}
                {entry.lines.map((line, i) =>
                  line.href ? (
                    <Link
                      key={i}
                      href={line.href}
                      prefetch={false}
                      className={`block whitespace-pre-wrap break-words underline underline-offset-4 hover:text-[var(--accent)] ${
                        line.tone ? TONE_CLASS[line.tone] : "text-[var(--soft)]"
                      }`}
                    >
                      {line.text}
                    </Link>
                  ) : (
                    <p
                      key={i}
                      className={`whitespace-pre-wrap break-words ${
                        line.tone ? TONE_CLASS[line.tone] : "text-[var(--soft)]"
                      }`}
                    >
                      {line.text}
                    </p>
                  )
                )}
              </div>
            ))}
            {typing !== null && (
              <p className="text-[var(--foreground)]">
                <span className="text-[var(--accent)]">$ </span>
                {typing}
                <span aria-hidden="true" className="term-cursor text-[var(--accent)]">
                  ▊
                </span>
              </p>
            )}
          </div>

          <form
            className="flex items-center gap-2 border-t border-[var(--border)] px-4 py-3 transition-colors focus-within:bg-[rgba(255,255,255,0.03)] sm:px-5"
            onSubmit={(e) => {
              e.preventDefault();
              execute(input);
              setInput("");
            }}
          >
            <label htmlFor="term-input" className="sr-only">
              Terminal command
            </label>
            <span aria-hidden="true" className="shrink-0 font-mono text-xs text-[var(--accent)]">
              $
            </span>
            <input
              id="term-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="term-input min-w-0 flex-1 font-mono text-base sm:text-xs"
              placeholder="type help"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="send"
              spellCheck={false}
            />
          </form>

          <div className="flex flex-wrap gap-2 border-t border-[var(--border)] px-4 py-4 sm:px-5">
            {COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => execute(cmd)}
                className="text-button"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Rail */}
        <div className="flex flex-col gap-6">
          <div className="ascii-panel p-5 sm:p-6">
            <p className="eyebrow">For terminal natives</p>
            <p className="mt-4 font-mono text-sm text-[var(--foreground)]">
              <span className="text-[var(--accent)]">$ </span>
              curl https://ishaanjindal.tech
            </p>
            <div className="mt-4">
              <CopyButton text="curl https://ishaanjindal.tech" label="Copy command" />
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
              Terminal user-agents get ANSI text instead of HTML. The same
              answers, zero markup.
            </p>
          </div>
          <div className="ascii-panel p-5 font-mono text-xs leading-7 text-[var(--muted)] sm:p-6">
            <p className="eyebrow">Also answers</p>
            <p className="mt-3">curl https://ishaanjindal.tech/about</p>
            <p>curl https://ishaanjindal.tech/projects</p>
            <p>curl https://ishaanjindal.tech/contact</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalSection;
