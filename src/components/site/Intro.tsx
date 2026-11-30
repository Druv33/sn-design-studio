import { SiteText, useSiteContent } from "@/lib/site-content";



import { Eyebrow, Reveal } from "./ui";



export function Intro() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  const FACTS = content.intro.facts;
  return (
    <section className="grain relative overflow-hidden bg-alabaster py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow><SiteText id="Intro.1" />{STUDIO.since}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display mt-8 text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.18] text-espresso"><SiteText id="Intro.2" /><em className="text-copper-deep"><SiteText id="Intro.3" /></em><SiteText id="Intro.4" /></p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-[0.975rem] leading-[1.85] text-slate"><SiteText id="Intro.5" /></p>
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
                src={asset("Intro.passage")}
                alt={c("Intro.6")}
                loading="lazy"
                className="aspect-[3/5] w-full object-cover"
              />
            </Reveal>
            <Reveal y={60} delay={0.15} className="mb-16">
              <div className="rounded-arch overflow-hidden shadow-soft">
                <img
                  src={asset("Intro.pooja")}
                  alt={c("Intro.7")}
                  loading="lazy"
                  className="aspect-[3/4.4] w-full object-cover"
                />
              </div>
              <p className="eyebrow mt-4 text-[0.58rem] text-slate"><SiteText id="Intro.8" /></p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
