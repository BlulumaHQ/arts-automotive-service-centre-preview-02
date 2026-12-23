import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, NAV, SERVICES } from "@/lib/facts";
import { FakeLink } from "@/components/fake-link";
import { Frame, Logo } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";

// Header logo: stacked logo (1.6:1), 品味總管 §1 "square or stacked": desktop 62px, phone 46px tall; shrink-0.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-orange bg-white text-ink">
      <div className="wrap flex h-[72px] items-center justify-between gap-4 md:h-[88px]">
        <Link to="/" className="shrink-0 no-underline" aria-label="Art's Automotive Service Centre home">
          <Logo animate className="h-[46px] w-auto md:h-[62px]" />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="navlink font-display text-[19px] font-bold no-underline">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={FACTS.phoneHref} className="btn btn-blue !min-h-[48px] !px-5 max-md:hidden">{FACTS.phone}</a>
          <a href={FACTS.phoneHref} className="grid h-11 w-11 place-items-center rounded-[6px] bg-blue text-white md:hidden" aria-label={`Call ${FACTS.phone}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[3px] w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[3px] w-6 bg-orange transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-[3px] w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="block border-b border-ink/15 py-3 font-display text-[30px] font-bold no-underline">{m.label}</FakeLink>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#estimate" onClick={() => setOpen(false)} className="btn btn-blue">Get an estimate</a>
            <a href={FACTS.phoneHref} className="btn btn-ink-line">{FACTS.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * Footer moment: your keys, back on the hook. A big key ring hangs from a hook with the shop's
 * phone number on its tag. It swings toward the cursor and settles; on phones it sways on its own.
 */
function KeyRing() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const host = el.closest("footer")!;
    let a = 14, v = 0, target = 0, raf = 0;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      target = Math.max(-24, Math.min(24, (e.clientX - (b.left + b.width / 2)) / 18));
    };
    const leave = () => { target = 0; };
    if (fine) { host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave); }
    const tick = (t: number) => {
      const tg = fine ? target : 5 * Math.sin(t / 1400);
      v += (tg - a) * 0.01; v *= 0.96; a += v;
      el.style.setProperty("--sw", `${a.toFixed(2)}deg`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div className="relative mx-auto flex w-[300px] flex-col items-center md:w-[340px]">
      <span className="fk-hook" aria-hidden="true" />
      <div ref={box} className="fk relative flex flex-col items-center">
        <span className="fk-ring" aria-hidden="true" />
        <svg className="fk-key" viewBox="0 0 40 90" aria-hidden="true">
          <rect x="6" y="2" width="28" height="34" rx="9" fill="#2B3037" />
          <circle cx="20" cy="12" r="4" fill="#59626E" />
          <path d="M16 36h8v46l-4 6-4-6v-6h-4v-5h4v-4h-3v-5h3z" fill="#C6CCD3" />
        </svg>
        <a href={FACTS.phoneHref} className="fk-tag no-underline" aria-label={`Call ${FACTS.phone}`}>
          <span className="kt-eye" aria-hidden="true" />
          <span className="block text-[15px] font-semibold uppercase tracking-[.14em] text-ink/70">Call the shop</span>
          <span className="mt-1 block font-display text-[34px] font-bold leading-none text-ink md:text-[38px]">{FACTS.phone}</span>
        </a>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Frame className="pointer-events-none absolute -right-[14%] bottom-[-8%] w-[90%] opacity-[.07] md:-right-[6%] md:w-[52%]" color="#E2621B" />
      <div className="wrap relative grid gap-10 pt-20 md:grid-cols-[1.1fr_1fr] md:items-center md:pt-32">
        <div>
          <p className="kicker text-orange">Done right the first time</p>
          <p className="mt-3 font-display text-[46px] font-bold leading-[1] md:text-[76px]">Your keys,<br /><span className="text-orange">back on the hook.</span></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#estimate" className="btn btn-orange">Get an estimate</a></Magnetic>
            <Magnetic><a href={FACTS.maps} target="_blank" rel="noopener" className="btn btn-white-line">Directions</a></Magnetic>
          </div>
        </div>
        <KeyRing />
      </div>
      <div className="wrap relative mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="text-[16px] leading-[1.7]">
          <span className="inline-block rounded-[6px] bg-white p-3"><Logo className="h-[64px] w-auto" /></span>
          <p className="mt-4 max-w-[38ch] text-white/75">{FACTS.tagline} in Vancouver for over {FACTS.years} years. {FACTS.badge}.</p>
        </div>
        <div className="text-[16px] leading-[1.8]">
          <p className="kicker mb-3 text-white/70">Services</p>
          <div className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {SERVICES.slice(0, 6).map((s) => <FakeLink key={s.slug} href={s.href} className="block no-underline hover:text-orange">{s.title}</FakeLink>)}
            <a href="#services" className="block no-underline hover:text-orange">All services →</a>
          </div>
        </div>
        <div className="text-[16px] leading-[1.8]">
          <p className="kicker mb-3 text-white/70">Find us</p>
          <a href={FACTS.maps} target="_blank" rel="noopener" className="block no-underline hover:text-orange">{FACTS.street}<br />{FACTS.city}</a>
          <a href={FACTS.phoneHref} className="mt-2 block no-underline hover:text-orange">{FACTS.phone}</a>
          <p className="mt-3 text-white/70">{FACTS.payments.join(" · ")}</p>
        </div>
      </div>
      <div className="relative mt-12 border-t border-white/15">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-white/70 md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}</span>
          <span>Design concept for portfolio purposes only. Not the official website of {FACTS.name}.</span>
          <span>Web design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-orange">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: a key slides into the ignition and turns, then the white sheet slides away to the right. */
export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <div className="ld-stage">
        <svg viewBox="0 0 220 120" className="ld-ign">
          <circle cx="60" cy="60" r="46" fill="#F1EFEA" stroke="#17191C" strokeWidth="5" />
          <rect x="54" y="30" width="12" height="60" rx="3" fill="#17191C" />
          <g className="ld-key">
            <g className="ld-key-in">
              <path d="M60 56h70v8H60z" fill="#9AA3AD" />
              <rect x="128" y="38" width="64" height="44" rx="14" fill="#17191C" />
              <circle cx="176" cy="60" r="6" fill="#E2621B" />
            </g>
          </g>
        </svg>
        <Logo className="ld-logo" />
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
