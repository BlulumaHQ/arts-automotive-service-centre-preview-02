import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { KeyBoard } from "@/components/keyboard";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";
import { FACTS, PHOTOS } from "@/lib/facts";

// Hero 工廠 v2 — L custom "board + ticket": art fills the left 62%, words sit on a repair-order ticket
// on the right (phones: board on top, ticket below) · B custom "the key board" (hook board, ten key tags,
// one per service; the cursor sets them swinging, a click turns a tag over)
// · R custom bay door (rolls up from the floor in slats) / split doors (two halves open from the middle) / spray (diagonal wipe)
// · T custom typewriter (letters type on) / drop (words drop and swing) / stamp-free mask rise
// · C custom hanging tags 1–4 (the current one swings and fills).
// Heights (品味總管 §1): phone stacks board + ticket, so max(660, min(760, 100svh−header−20));
// tablet min(76svh, 700); laptop/desktop max(540, min(80svh, 750, 100svh−header−100)).
const HERO_H =
  "h-[max(680px,min(780px,calc(100svh-88px)))] md:h-[min(76svh,700px)] lg:h-[max(540px,min(80svh,750px,calc(100svh-180px)))]";

type Reveal = "none" | "bay" | "split" | "spray";
type Fx = "type" | "drop" | "mask";
type Slide = { key: string; img?: string; alt?: string; pos?: string; reveal: Reveal; fx: Fx; kicker: string; title: string[]; body: string; ctas: ReactNode };

const SLIDES: Slide[] = [
  {
    key: "board", reveal: "none", fx: "type",
    kicker: `Auto repair · ${FACTS.street}, Vancouver`,
    title: ["Leave the keys.", "We'll do the rest."],
    body: "Good & honest auto repair on Clark Drive, Vancouver. Import or domestic, Art and his crew fix it right the first time.",
    ctas: (
      <>
        <Magnetic><a href={FACTS.phoneHref} className="btn btn-blue">Call {FACTS.phone}</a></Magnetic>
        <Magnetic><a href="#estimate" className="btn btn-ink-line">Get an estimate</a></Magnetic>
      </>
    ),
  },
  {
    key: "bays", img: PHOTOS.bays.src, alt: PHOTOS.bays.alt, pos: "55% 50%", reveal: "bay", fx: "drop",
    kicker: "Complete automotive service",
    title: ["Every system,", "one shop."],
    body: "Engines, brakes, transmissions, electrical, cooling, suspension, exhaust and A/C, for import and domestic cars.",
    ctas: (
      <>
        <a href="#services" className="btn btn-blue">See the services</a>
        <a href={FACTS.phoneHref} className="btn btn-ink-line">{FACTS.phone}</a>
      </>
    ),
  },
  {
    key: "brake", img: PHOTOS.brake.src, alt: PHOTOS.brake.alt, pos: "50% 50%", reveal: "split", fx: "mask",
    kicker: "BCAA Approved Auto Repair",
    title: ["Stop sure.", "Every time."],
    body: "Brake inspection, repair and replacement, from a BCAA Approved Auto Repair shop on Clark Drive.",
    ctas: (
      <>
        <FakeLink href="/services/brake-service" className="btn btn-blue">Brake service</FakeLink>
        <a href="#estimate" className="btn btn-ink-line">Get an estimate</a>
      </>
    ),
  },
  {
    key: "engine", img: PHOTOS.engine.src, alt: PHOTOS.engine.alt, pos: "60% 45%", reveal: "spray", fx: "drop",
    kicker: "Fixed right the first time",
    title: ["Back on the", "road fast."],
    body: "It's always a bad day when your car breaks down. Give us a call for an estimate or for more about our services.",
    ctas: (
      <>
        <a href="#estimate" className="btn btn-blue">Request an estimate</a>
        <FakeLink href="/about" className="btn btn-ink-line">About Art's</FakeLink>
      </>
    ),
  },
];

const DUR = 7500;
const SLATS = 8;

function Title({ lines, fx, main }: { lines: string[]; fx: Fx; main: boolean }) {
  const Tag = main ? "h1" : "h2";
  let n = 0;
  return (
    <Tag className={`hx hx-${fx} text-[clamp(38px,min(4.4vw,8.6svh),70px)] leading-[1]`}>
      {lines.map((l, li) => (
        <span key={li} className={`block ${li === lines.length - 1 ? "text-orange-d" : ""} ${fx === "mask" ? "overflow-hidden pb-[.08em]" : ""}`}>
          {fx === "mask" ? (
            <span className="hx-p inline-block" style={{ ["--i" as string]: li }}>{l}</span>
          ) : fx === "drop" ? (
            l.split(" ").map((w, wi) => <span key={wi} className="hx-p inline-block pr-[.22em]" style={{ ["--i" as string]: n++ }}>{w}</span>)
          ) : (
            l.split(" ").map((w, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap pr-[.22em]">
                {w.split("").map((c, ci) => <span key={ci} className="hx-p inline-block" style={{ ["--i" as string]: n++ }}>{c}</span>)}
              </span>
            ))
          )}
        </span>
      ))}
    </Tag>
  );
}

export function Hero() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback((n: number) => setCur((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  useEffect(() => {
    window.clearTimeout(timer.current);
    if (paused) return;
    timer.current = window.setTimeout(() => go(cur + 1), cur === 0 ? DUR + 3500 : DUR);
    return () => window.clearTimeout(timer.current);
  }, [cur, paused, go]);

  return (
    <section
      className={`hero relative isolate overflow-hidden bg-board ${HERO_H}`}
      aria-roledescription="carousel"
      aria-label="Art's Automotive"
      onFocusCapture={() => setPaused(true)}
    >
      {SLIDES.map((s, i) => {
        const on = i === cur;
        return (
          <div key={s.key} className={`slide absolute inset-0 ${on ? "is-on" : ""}`} aria-hidden={!on} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
            <div className="absolute inset-x-0 top-0 h-[46%] md:inset-y-0 md:left-0 md:right-auto md:h-full md:w-[60%]">
              {s.img ? (
                <div className={`rv rv-${s.reveal} absolute inset-0 overflow-hidden`}>
                  {s.reveal === "bay" ? (
                    <div className="absolute inset-0 flex flex-col">
                      {Array.from({ length: SLATS }, (_, k) => (
                        <div key={k} className="rv-slat relative w-full flex-1 overflow-hidden" style={{ ["--k" as string]: SLATS - 1 - k }}>
                          <img src={s.img} alt={k === 0 ? s.alt : ""} className="absolute left-0 w-full max-w-none object-cover" style={{ height: `${SLATS * 100}%`, top: `${-k * 100}%`, objectPosition: s.pos }} loading="lazy" />
                        </div>
                      ))}
                    </div>
                  ) : s.reveal === "split" ? (
                    <>
                      <div className="rv-half rv-l absolute inset-y-0 left-0 w-1/2 overflow-hidden"><img src={s.img} alt={s.alt} className="absolute left-0 top-0 h-full w-[200%] max-w-none object-cover" style={{ objectPosition: s.pos }} loading="lazy" /></div>
                      <div className="rv-half rv-r absolute inset-y-0 right-0 w-1/2 overflow-hidden"><img src={s.img} alt="" className="absolute right-0 top-0 h-full w-[200%] max-w-none object-cover" style={{ objectPosition: s.pos }} loading="lazy" /></div>
                    </>
                  ) : (
                    <img src={s.img} alt={s.alt} className="rv-img absolute inset-0 h-full w-full object-cover" style={{ objectPosition: s.pos }} loading="lazy" />
                  )}
                </div>
              ) : (
                <div className="pegboard absolute inset-0">
                  {on || i === 0 ? <div className="absolute inset-x-[3%] bottom-[2%] top-[4%] md:inset-x-[5%] md:bottom-[6%] md:top-[7%]"><KeyBoard /></div> : null}
                  <p className="kb-hint absolute bottom-3 left-1/2 hidden -translate-x-1/2 rounded-full bg-ink/80 px-4 py-1.5 text-[15px] text-white md:block">Brush the tags · click one to turn it over</p>
                </div>
              )}
            </div>
            {/* the ticket */}
            <div className="absolute inset-x-0 bottom-0 top-[46%] flex md:inset-y-0 md:left-[57%] md:right-0 md:top-0 md:items-center">
              <div className="ticket hcopy relative w-full px-5 pb-[78px] pt-6 md:mr-[5%] md:px-9 md:pb-10 md:pt-9 lg:px-11">
                <p className="hin kicker text-orange-d" style={{ ["--i" as string]: 0 }}>{s.kicker}</p>
                <div className="mt-3"><Title lines={s.title} fx={s.fx} main={i === 0} /></div>
                <p className="hin mt-4 max-w-[42ch] text-[17px] leading-[1.55] text-ink/85" style={{ ["--i" as string]: 2 }}>{s.body}</p>
                <div className="hin hero-ctas mt-6 flex flex-wrap gap-3" style={{ ["--i" as string]: 3 }}>{s.ctas}</div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls: four small hanging tags. The current one swings and fills as the slide runs. */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 flex items-end gap-3 pb-4 pr-5 md:pb-6 md:pr-[5%]">
        <div className="pointer-events-auto flex items-start gap-1" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button key={s.key} role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}: ${s.kicker}`} onClick={() => { go(i); setPaused(true); }} className={`mini group relative flex h-12 w-11 justify-center ${i === cur ? "is-on" : ""}`}>
              <span className="mini-tag" key={i === cur ? `on-${cur}` : "off"} style={{ animationDuration: `${i === 0 ? DUR + 3500 : DUR}ms`, animationPlayState: paused ? "paused" : "running" }}>
                <span className="relative z-[1]">{i + 1}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="pointer-events-auto flex gap-1.5">
          <button className="sqbtn" onClick={() => { go(cur - 1); setPaused(true); }} aria-label="Previous slide"><span aria-hidden="true">←</span></button>
          <button className="sqbtn" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slides" : "Pause slides"}><span aria-hidden="true" className="text-[13px]">{paused ? "▶" : "❚❚"}</span></button>
          <button className="sqbtn" onClick={() => { go(cur + 1); setPaused(true); }} aria-label="Next slide"><span aria-hidden="true">→</span></button>
        </div>
      </div>
    </section>
  );
}
