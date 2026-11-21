import pooja from "@/assets/projects/pooja-unit-fluted-glass.jpg.asset.json";
import passage from "@/assets/projects/passage-sculpted-fluted-columns.jpg.asset.json";
import { STUDIO } from "@/lib/site";
import { Eyebrow, Reveal } from "./ui";

const FACTS = [
  { value: `${STUDIO.since}`, label: "Designing homes since" },
  { value: `${STUDIO.rating}★`, label: "Google rating" },
  { value: STUDIO.reviewCount, label: "Verified reviews" },
  { value: "A–Z", label: "Design to handover" },
];

export function Intro() {
  return (
    <section className="grain relative overflow-hidden bg-alabaster py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>SN Design Studio · Est. {STUDIO.since}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display mt-8 text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.18] text-espresso">
              We design homes that feel <em className="text-copper-deep">inevitable</em> — quiet arches, honest
              timber, fluted light and craftsmanship you notice only when you touch it.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-[0.975rem] leading-[1.85] text-slate">
              From our studio at Isquare Corporate Park, Science City, we plan, design and personally execute
              complete residences across Ahmedabad and Gandhinagar — furniture, wallpaper, flooring, lighting and
              styling, under one accountable team.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 border-t border-hairline sm:grid-cols-4">
            {FACTS.map((f, i) => (
              <Reveal
                key={f.label}
                delay={0.1 * i}
                className="border-b border-hairline py-6 pr-4 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:[&:not(:first-child)]:pl-6"
              >
                <p className="font-display text-[2.6rem] leading-none text-espresso">{f.value}</p>
                <p className="eyebrow mt-3 text-[0.58rem] text-slate">{f.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="grid grid-cols-2 items-end gap-4">
            <Reveal y={60} className="rounded-arch overflow-hidden shadow-soft">
              <img
                src={passage.url}
                alt="Sculpted rounded plaster columns framing a passage"
                loading="lazy"
                className="aspect-[3/5] w-full object-cover"
              />
            </Reveal>
            <Reveal y={60} delay={0.15} className="mb-16">
              <div className="rounded-arch overflow-hidden shadow-soft">
                <img
                  src={pooja.url}
                  alt="Contemporary pooja unit with a circular backlit altar"
                  loading="lazy"
                  className="aspect-[3/4.4] w-full object-cover"
                />
              </div>
              <p className="eyebrow mt-4 text-[0.58rem] text-slate">Arch · Flute · Light</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
