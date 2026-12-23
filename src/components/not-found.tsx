import { Link } from "@tanstack/react-router";
import { FACTS } from "@/lib/facts";

// 404: an empty hook on the key board. The tag that should be here has gone missing.
export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-shop text-ink">
      <div className="wrap relative grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div>
          <p className="kicker text-orange-d">Error 404</p>
          <h1 className="mt-4 text-[56px] leading-[1] md:text-[92px]">No keys on<br /><span className="text-orange-d">this hook.</span></h1>
          <p className="mt-6 max-w-[44ch] text-[18px] text-ink/80">The page you were looking for isn't here. Head back to the homepage, or call <a href={FACTS.phoneHref} className="text-ink underline">{FACTS.phone}</a> and talk to a person.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-blue">Back to the homepage</Link>
            <a href={FACTS.phoneHref} className="btn btn-ink-line">Call the shop</a>
          </div>
        </div>
        <div className="pegboard relative mx-auto h-[360px] w-full max-w-[460px] rounded-[6px]" aria-hidden="true">
          <span className="kb-hook absolute left-1/2 top-[22%] -translate-x-1/2" />
          <span className="nf-tag absolute left-1/2 top-[30%] font-display text-[64px] font-bold">404</span>
        </div>
      </div>
    </section>
  );
}
