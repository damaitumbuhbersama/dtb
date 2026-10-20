import Image from "next/image";
import { SITE } from "../lib/site";

const POINTS = [
  "Licensed and insured construction company",
  "Experienced engineers, architects & site crews",
  "Honest timelines and transparent reporting",
  "Local knowledge across Indonesia",
];

export function About() {
  return (
    <section id="about" className="bg-neutral-50 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* visual */}
        <div className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
              <Image
                src="/about-img-2.jpeg"
                alt="Quality Craftsmanship"
                fill
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
              <p className="relative mt-3 font-display text-lg font-bold uppercase leading-tight">
                Quality Craftsmanship
              </p>
            </div>
            <div className="relative mt-8 flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
              <Image
                src="/about-img-1.jpeg"
                alt="Expert Team"
                fill
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
              <p className="relative mt-3 font-display text-lg font-bold uppercase leading-tight">
                Expert Team
              </p>
            </div>
          </div>
        </div>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            Who We Are
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
            Building dreams into reality, together
          </h2>
          <p className="mt-5 leading-relaxed text-ink/60">
            {SITE.name} was founded in 2025, built on construction experience
            dating back to 1996. Over more than 29 years, we have developed
            strong capabilities across a wide range of construction work,
            making us a reliable partner for projects that are high-quality,
            safe, and built for long-term value.
          </p>
          <p className="mt-4 leading-relaxed text-ink/60">
            Our experience spans multiple sectors, including offices,
            warehouses, hospitality, industrial facilities, farms, and golf
            courses. With a focus on quality, professionalism, and client
            satisfaction, we are committed to being a trusted partner in
            delivering every project on time, efficiently, and to the
            highest standards.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs text-brand">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
