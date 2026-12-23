import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/lib/facts";

/**
 * Concept B "the key board": the hook board behind every shop counter. Each hook holds a car key
 * on a paper tag, and every tag is one of Art's services. Tags hang like pendulums: brushing the
 * cursor through them sets them swinging; a click (or tap) turns a tag over to show what that
 * service covers. On phones and when nobody touches it, a breeze sets one tag swinging now and then.
 */
type Props = { count?: number };

// Shorter names so they fit on a key tag (the full name is in the button label and on the back).
const SHORT: Record<string, string> = { transmission: "Transmission", electrical: "Electrical", cooling: "Cooling System", suspension: "Suspension", exhaust: "Exhaust", ac: "Air Conditioning", maintenance: "Maintenance" };

export function KeyBoard({ count = 10 }: Props) {
  const board = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const list = SERVICES.slice(0, count);

  useEffect(() => {
    const el = board.current!;
    const items = [...el.querySelectorAll<HTMLElement>(".kt")].filter((n) => n.offsetParent !== null);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const st = items.map(() => ({ a: 0, v: 0 }));
    // hello swing on load, one after another
    st.forEach((s, i) => { s.v = 0; s.a = (i % 2 ? -1 : 1) * (6 + (i % 3) * 2); });
    let last = { x: 0, y: 0, t: 0 }, raf = 0;
    const move = (e: PointerEvent) => {
      const now = performance.now();
      const vx = last.t ? (e.clientX - last.x) / Math.max(8, now - last.t) : 0;
      last = { x: e.clientX, y: e.clientY, t: now };
      items.forEach((it, i) => {
        const b = it.getBoundingClientRect();
        if (e.clientY < b.top - 10 || e.clientY > b.bottom + 10) return;
        const d = Math.abs(e.clientX - (b.left + b.width / 2));
        if (d < b.width * 0.6) st[i].v += vx * 1.6 * (1 - d / (b.width * 0.6));
      });
    };
    if (fine) el.addEventListener("pointermove", move);
    let breeze = 0;
    const tick = (t: number) => {
      if (!fine && t - breeze > 2400) { breeze = t; const k = Math.floor(Math.random() * st.length); st[k].v += (Math.random() > 0.5 ? 1 : -1) * 1.4; }
      st.forEach((s, i) => {
        s.v += -s.a * 0.012; s.v *= 0.975; s.a += s.v;
        s.a = Math.max(-38, Math.min(38, s.a));
        items[i].style.setProperty("--sw", `${s.a.toFixed(2)}deg`);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div ref={board} className="kb relative h-full w-full">
      <div className="kb-grid grid h-full grid-cols-3 grid-rows-2 md:grid-cols-5">
        {list.map((s, i) => (
          <div key={s.slug} className={`relative flex justify-center ${i >= 6 ? "max-md:hidden" : ""}`} style={{ ["--i" as string]: i }}>
            <span className="kb-hook" aria-hidden="true" />
            <button
              type="button"
              className={`kt ${open === s.slug ? "is-open" : ""}`}
              aria-expanded={open === s.slug}
              aria-label={`${s.title}: ${open === s.slug ? "hide" : "show"} what's included`}
              onClick={() => setOpen((o) => (o === s.slug ? null : s.slug))}
            >
              <span className="kt-ring" aria-hidden="true" />
              <svg className="kt-key" viewBox="0 0 40 90" aria-hidden="true">
                <rect x="6" y="2" width="28" height="34" rx="9" fill="#23272D" />
                <circle cx="20" cy="12" r="4" fill="#5B6470" />
                <path d="M16 36h8v46l-4 6-4-6v-6h-4v-5h4v-4h-3v-5h3z" fill="#B9C0C8" />
              </svg>
              <span className="kt-tag">
                <span className="kt-face kt-front">
                  <span className="kt-eye" aria-hidden="true" />
                  <span className="kt-no">No. {String(i + 1).padStart(2, "0")}</span>
                  <span className="kt-name">{SHORT[s.slug] ?? s.title}</span>
                </span>
                <span className="kt-face kt-back">
                  <span className="kt-eye" aria-hidden="true" />
                  <span className="kt-desc"><b className="mb-1 block font-display text-[16px] leading-tight">{s.title}</b>{s.desc}</span>
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
