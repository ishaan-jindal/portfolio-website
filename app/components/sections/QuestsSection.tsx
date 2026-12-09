import Link from "next/link";
import CopyButton from "../utils/CopyButton";
import { Rise, Stagger, StaggerItem } from "../utils/motion";

const KONAMI_KEYS = ["↑", "↑", "↓", "↓", "←", "→", "←", "→", "B", "A"];

const QUESTS = [
  {
    key: "/tea",
    line: "I built a tea room: ASCII kettle, house rules, and a steep timer. Earl grey, no sugar, ever.",
    action: (
      <Link href="/tea" prefetch={false} className="text-button">
        Enter /tea
      </Link>
    ),
  },
  {
    key: "/matrix",
    line: "I built a fake mainframe log under ASCII rain. The exploit fails because the firewall runs on tea.",
    action: (
      <Link href="/matrix" prefetch={false} className="text-button">
        Enter /matrix
      </Link>
    ),
  },
  {
    key: "konami",
    line: "I kept the old code working. Type it anywhere outside inputs and the page rains ASCII. 1337, tea, and sudo do smaller tricks.",
    action: (
      <p className="flex flex-wrap gap-1" aria-label="Up up down down left right left right B A">
        {KONAMI_KEYS.map((k, i) => (
          <kbd
            key={i}
            className="border border-[var(--border)] px-1.5 py-0.5 font-mono text-[0.6875rem] text-[var(--soft)]"
          >
            {k}
          </kbd>
        ))}
      </p>
    ),
  },
  {
    key: "curl",
    line: "I serve the whole site as ANSI text to terminal clients. Same words, zero HTML.",
    action: <CopyButton text="curl https://ishaanjindal.tech" label="Copy command" />,
  },
];

export const questCount = QUESTS.length;

const QuestsSection = () => (
  <div>
    <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <Rise scroll>
        <div>
          <p className="eyebrow">
            <span className="text-[var(--accent)]">04</span> / 06
          </p>
          <h2 className="section-title mt-4">
            Side
            <br />
            quests
          </h2>
        </div>
      </Rise>
      <Rise scroll delay={0.1}>
        <p className="max-w-sm text-sm leading-6 text-[var(--soft)] lg:text-right">
          Four doors I left unlocked on purpose. No signup, no feed, no
          algorithm. No final boss.
        </p>
      </Rise>
    </div>

    <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" gap={0.06}>
      {QUESTS.map((quest) => (
        <StaggerItem key={quest.key} className="h-full">
          <div className="quest-card ascii-panel flex h-full flex-col gap-4 p-5 sm:p-6">
            <p className="font-mono text-lg font-bold text-[var(--accent)]">
              {quest.key}
            </p>
            <p className="text-sm leading-6 text-[var(--soft)]">{quest.line}</p>
            <div className="mt-auto pt-1">{quest.action}</div>
          </div>
        </StaggerItem>
      ))}
    </Stagger>

    <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--muted)]">
      devtools spell: <span className="text-[var(--soft)]">__ishaan.help()</span>{" "}
      — I left a console greeting too.
    </p>
  </div>
);

export default QuestsSection;
