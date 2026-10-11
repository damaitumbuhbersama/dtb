import { BENEFITS } from "../lib/site";

export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 [background-image:repeating-linear-gradient(45deg,transparent,transparent_20px,#e7121a_20px,#e7121a_40px)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
            The advantages of building with us
          </h2>
          <p className="mt-4 leading-relaxed text-white/60">
            We&apos;ve earned our clients&apos; trust by doing the fundamentals
            exceptionally well, project after project.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-brand/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-2xl">
                {benefit.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
