"use client";

import { useEffect, useState } from "react";

export function Terminal({ lines }: { lines: string[] }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = lines[idx % lines.length];
    let delay = deleting ? 22 : 48;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIdx((i) => i + 1);
      } else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, idx, lines]);

  return (
    <p className="font-mono text-[15px] leading-relaxed break-words text-ink sm:text-lg" aria-label={lines.join(". ")} data-lines={JSON.stringify(lines)}>
      <span className="text-sun">&gt;</span> <span aria-hidden data-terminal-text>{text}</span>
      <span className="caret ml-1 inline-block h-[1.05em] w-[0.6em] translate-y-[3px] bg-sun" aria-hidden />
    </p>
  );
}
