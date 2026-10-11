import { SITE } from "../lib/site";

export function Contact() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="absolute inset-0 opacity-15 [background-image:repeating-linear-gradient(45deg,transparent,transparent_18px,#000_18px,#000_36px)]"
          />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
                Ready to build<br />your future?
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/80">
                Tell us about your project and get a free, no-obligation quote
                from our team. Let&apos;s turn your dreams into reality.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`tel:${SITE.phoneHref}`}
                  className="flex items-center gap-3 text-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 text-lg">
                    📞
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/60">
                      Call us
                    </span>
                    <span className="font-semibold">{SITE.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 text-lg">
                    ✉️
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-white/60">
                      Email us
                    </span>
                    <span className="block break-all font-semibold">
                      {SITE.email}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* quick form */}
            <form
              className="rounded-2xl bg-white p-6 shadow-xl"
              action={`mailto:${SITE.email}`}
              method="post"
            >
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-ink/15 px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                    Phone / Email
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    required
                    placeholder="How can we reach you?"
                    className="mt-1.5 w-full rounded-lg border border-ink/15 px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                    Project details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Tell us what you'd like to build"
                    className="mt-1.5 w-full resize-none rounded-lg border border-ink/15 px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  Request Free Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
