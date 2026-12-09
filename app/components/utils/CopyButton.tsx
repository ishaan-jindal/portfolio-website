"use client";

import { useEffect, useRef, useState } from "react";

/** Copy-to-clipboard with a transient state label. No deps. */
export default function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // ponytail: execCommand fallback for non-secure contexts; drop when
      // the async clipboard API is available everywhere we ship.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    setState(ok ? "done" : "fail");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="text-button"
      aria-label={state === "done" ? `Copied: ${text}` : `Copy: ${text}`}
    >
      {state === "done" ? "copied ✓" : state === "fail" ? "copy failed" : label}
    </button>
  );
}
