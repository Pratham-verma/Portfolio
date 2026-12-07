"use client";

import { useEffect, useState } from "react";

/** Types and deletes each role in turn, like a terminal prompt. */
export default function TypingRoles({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = roles[0].length;
    let deleting = true;
    let id = 0;

    const loop = () => {
      n += deleting ? -1 : 1;
      setText(roles[i].slice(0, n));
      let wait = deleting ? 40 : 75;
      if (deleting && n === 0) {
        deleting = false;
        i = (i + 1) % roles.length;
        wait = 400;
      } else if (!deleting && n === roles[i].length) {
        deleting = true;
        wait = 2200;
      }
      id = window.setTimeout(loop, wait);
    };

    // Show the first role for a while after the intro loader, then start cycling.
    const begin = () => {
      id = window.setTimeout(loop, 2600);
    };
    if (document.documentElement.dataset.booted) begin();
    else window.addEventListener("app:booted", begin, { once: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("app:booted", begin);
    };
  }, [roles]);

  return (
    <span className="typing" aria-label={roles.join(", ")}>
      <span aria-hidden>{text}</span>
      <span className="typing__caret" aria-hidden />
    </span>
  );
}
