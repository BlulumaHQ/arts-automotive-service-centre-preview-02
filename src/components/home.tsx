import { useEffect, useRef, type FormEvent } from "react";
import { Hero } from "@/components/hero";
import { FakeLink } from "@/components/fake-link";
import { SvcIcon } from "@/components/icons";
import { bandDataUri, Logo } from "@/components/logo";
import { Magnetic, Tilt } from "@/components/parts/motion";
import { ABOUT, FACTS, PHOTOS, REVIEW, SERVICES } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

/* 1 · How it goes: three steps on the storefront-orange slab, joined by one key-ring line */
function Steps() {
  const ref = useInView<HTMLOListElement>(0.3);
  const steps = [
    { t: "Call or send the form", d: `Tell us what the car is doing. ${FACTS.phone}, or the estimate form below.` },
    { t: `Drop it at ${FACTS.street}`, d: "Bring the car to the shop and leave the keys with Art's crew." },
    { t: "Pick up your keys", d: "Fixed right the first time, and back on the road." },
  ];
  return (
    <section className="slant relative bg-orange text-ink">
      <div className="wrap relative py-14 md:py-20">
        <ol ref={ref} className="steps relative grid gap-8 md:grid-cols-3 md:gap-10">
          <span className="steps-line pointer-events-none absolute left-[22px] top-6 hidden h-[3px] bg-ink md:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={i} className="step relative" style={{ ["--i" as string]: i }}>
              <span className="step-no grid h-12 w-12 place-items-center rounded-full bg-ink font-display text-[22px] font-bold text-white">{i + 1}</span>
              <p className="mt-5 font-display text-[28px] font-bold leading-tight md:text-[32px]">{s.t}</p>
              <p className="mt-2 max-w-[34ch] text-[17px] leading-[1.55]">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 2 · Services as a repair order: ruled lines, a box ticks itself when you point at a row */
function RepairOrder() {
  const ref = useInView<HTMLDivElement>(0.12);
  return (
    <section id="services" className="relative overflow-hidden bg-shop py-20 text-ink md:py-28">
      <div className="wrap relative grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker text-orange-d">What we fix</p>
          <h2 className="mt-3 text-[44px] leading-[1.02] md:text-[64px]">One order.<br /><span className="text-orange-d">The whole car.</span></h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.6] text-ink/80">Complete automotive service for import and domestic cars. Not sure which line your problem is on? Call and describe it, Art's crew will sort it out.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Magnetic><a href="#estimate" className="btn btn-blue">Get an estimate</a></Magnetic>
            <FakeLink href="/services" className="btn btn-ink-line">All services</FakeLink>
          </div>
        </div>
        <div ref={ref} className="order relative rounded-[6px] bg-white px-5 pb-6 pt-5 md:px-9 md:pb-9 md:pt-8">
          <div className="flex items-end justify-between border-b-2 border-ink pb-4">
            <Logo className="h-[58px] w-auto md:h-[68px]" />
            <div className="text-right font-display text-[16px] font-bold uppercase leading-tight tracking-[.08em] text-ink/70">Repair order<br /><span className="text-orange-d">Import · Domestic</span></div>
          </div>
          <ul className="mt-2">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="ro-row" style={{ ["--i" as string]: i }}>
                <FakeLink href={s.href} className="group flex items-center gap-4 py-3.5 no-underline md:gap-5">
                  <span className="ro-box relative grid h-7 w-7 shrink-0 place-items-center rounded-[4px] border-2 border-ink" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="ro-tick absolute h-6 w-6"><path d="M4 12.5l5 5L20 6" fill="none" stroke="#B4400A" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" /></svg>
                  </span>
                  <SvcIcon k={s.icon} className="h-8 w-8 shrink-0 text-blue" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[21px] font-bold leading-tight md:text-[23px]">{s.title}</span>
                    <span className="block text-[16px] leading-snug text-ink/70">{s.desc}</span>
                  </span>
                  <span className="hidden text-[15px] font-semibold text-blue md:block">Details →</span>
                </FakeLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 3 · The shop: a pegboard wall with the crew's photo, the storefront and the BCAA badge pinned up */
function Shop() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="band-stripe pointer-events-none absolute -left-[10%] top-[18%] h-[110px] w-[130%] -rotate-[6deg] opacity-[.12] md:h-[170px]" style={{ backgroundImage: bandDataUri("#E2621B"), backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }} />
      <div className="wrap relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="kicker text-orange">The shop on Clark Drive</p>
          <h2 className="mt-3 text-[44px] leading-[1.02] md:text-[64px]">Try us once.<br /><span className="text-orange">You'll be back.</span></h2>
          <div className="mt-6 space-y-4 text-[18px] leading-[1.65] text-white/85">
            {ABOUT.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <p className="mt-6 text-[16px] text-white/70">We accept {FACTS.payments.join(" · ")}</p>
        </div>
        <div className="pegboard pegboard-dark relative min-h-[420px] rounded-[6px] p-6 md:min-h-[520px]">
          <Tilt max={7} className="pin absolute left-[5%] top-[7%] w-[66%] -rotate-[3deg]">
            <figure className="polaroid"><img src={PHOTOS.team.src} alt={PHOTOS.team.alt} width={400} height={236} className="aspect-[400/236] w-full object-cover" loading="lazy" /><figcaption>Art and his crew</figcaption></figure>
          </Tilt>
          <Tilt max={7} className="pin absolute bottom-[6%] right-[5%] w-[52%] rotate-[4deg]">
            <figure className="polaroid"><img src={PHOTOS.store.src} alt={PHOTOS.store.alt} width={338} height={249} className="aspect-[338/249] w-full object-cover" loading="lazy" /><figcaption>675 Clark Drive</figcaption></figure>
          </Tilt>
          <Tilt max={10} className="pin absolute bottom-[10%] left-[9%] w-[26%] -rotate-[8deg]">
            <img src={PHOTOS.badge.src} alt={PHOTOS.badge.alt} width={110} height={106} className="w-full rounded-[4px] shadow-[0_14px_24px_-12px_rgba(0,0,0,.7)]" loading="lazy" />
          </Tilt>
        </div>
      </div>
    </section>
  );
}

/* 4 · Review: a note taped to the counter */
function Review() {
  return (
    <section className="relative bg-shop py-20 text-ink md:py-28">
      <div className="wrap">
        <figure className="note relative mx-auto max-w-[920px] -rotate-[.6deg] bg-white px-7 pb-9 pt-12 md:px-14 md:pb-12 md:pt-16">
          <span className="tape absolute left-1/2 top-[-14px] h-8 w-36 -translate-x-1/2 rotate-[2deg]" aria-hidden="true" />
          <p className="kicker text-orange-d">From a customer</p>
          <blockquote className="mt-4 text-[22px] leading-[1.55] md:text-[26px]">“{REVIEW.quote}”</blockquote>
          <figcaption className="mt-6 font-display text-[18px] font-bold">— {REVIEW.who}</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* 5 · Estimate form as a work ticket */
function Estimate() {
  const { state, send } = useContact();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const service = String(f.get("service") || "");
    const vehicle = String(f.get("vehicle") || "");
    send({
      name: f.get("name"), email: f.get("email"), phone: f.get("phone"), company_website: f.get("company_website"),
      message: `${service ? `Service: ${service}\n` : ""}${vehicle ? `Vehicle: ${vehicle}\n` : ""}\n${f.get("message")}`,
    });
  };
  return (
    <section id="estimate" className="slant relative bg-orange py-20 text-ink md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="kicker">Estimates</p>
          <h2 className="mt-3 text-[44px] leading-[1.02] md:text-[64px]">What's it<br />doing?</h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.6]">Fill in the ticket and we'll get back to you with an estimate. Rather talk? Call the shop.</p>
          <a href={FACTS.phoneHref} className="mt-7 block font-display text-[44px] font-bold leading-none no-underline hover:underline md:text-[56px]">{FACTS.phone}</a>
          <a href={FACTS.maps} target="_blank" rel="noopener" className="mt-4 block text-[18px] leading-[1.5] no-underline hover:underline">{FACTS.street}<br />{FACTS.city}</a>
        </div>
        <form onSubmit={submit} className="ticket-form relative bg-white p-6 md:p-9">
          {state === "done" ? (
            <div className="grid min-h-[420px] place-items-center text-center" role="status">
              <div>
                <p className="stamp mx-auto inline-block">Received</p>
                <p className="mt-5 font-display text-[30px] font-bold">Thanks, we've got it.</p>
                <p className="mt-2 text-[17px] text-ink/75">We'll get back to you soon. Need it sooner? Call {FACTS.phone}.</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              <p className="flex items-center justify-between border-b-2 border-ink pb-3 font-display text-[18px] font-bold uppercase tracking-[.08em] sm:col-span-2">Estimate request <span className="text-orange-d">No. ____</span></p>
              <label className="field"><span>Name</span><input name="name" required autoComplete="name" /></label>
              <label className="field"><span>Phone</span><input name="phone" type="tel" autoComplete="tel" /></label>
              <label className="field sm:col-span-2"><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
              <label className="field"><span>Service</span>
                <select name="service" defaultValue="">
                  <option value="">Not sure yet</option>
                  {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
                  <option>Other</option>
                </select>
              </label>
              <label className="field"><span>Vehicle (year, make, model)</span><input name="vehicle" /></label>
              <label className="field sm:col-span-2"><span>What's it doing?</span><textarea name="message" rows={4} required /></label>
              <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button className="btn btn-blue" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send the ticket"}</button>
                {state === "error" && <p className="text-[16px] text-[#B42318]" role="alert">That didn't send. Please call {FACTS.phone}.</p>}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Steps />
      <RepairOrder />
      <Shop />
      <Review />
      <Estimate />
    </>
  );
}
