import { useEffect, useState } from "react";

const TYPE_MS = 55;
const ERASE_MS = 25;
const HOLD_MS = 1800;

/** Types each line out, holds, erases, and moves to the next. Shows the first line in full under reduced motion. */
export function useTypewriter(lines: string[]) {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [state, setState] = useState({ line: 0, length: 0, erasing: false });

  useEffect(() => {
    if (still) return;
    const { line, length, erasing } = state;
    const full = length === lines[line].length;
    const delay = erasing ? ERASE_MS : full ? HOLD_MS : TYPE_MS;

    const timer = setTimeout(() => {
      if (erasing && length === 0) setState({ line: (line + 1) % lines.length, length: 0, erasing: false });
      else if (erasing) setState({ line, length: length - 1, erasing });
      else if (full) setState({ line, length, erasing: true });
      else setState({ line, length: length + 1, erasing });
    }, delay);
    return () => clearTimeout(timer);
  }, [state, lines, still]);

  return still ? lines[0] : lines[state.line].slice(0, state.length);
}
