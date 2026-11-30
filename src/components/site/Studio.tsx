import { SiteText, useSiteContent } from "@/lib/site-content";
import { ArrowUpRight } from "lucide-react";



import { btn, Eyebrow, Reveal } from "./ui";



export function Studio() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  const PROMISES = content.about.promises;
  return (
    <section id="studio" className="grain relative overflow-hidden bg-sand py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 md:px-10 lg:grid-cols-2 lg:gap-24">
        <Reveal y={50} className="relative mx-auto w-full max-w-[520px]">
          <div className="rounded-arch overflow-hidden border-[10px] border-cream bg-cream shadow-soft">
            <img
              src={asset("Studio.founder")}
              alt={c("Studio.1")}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="glass absolute -bottom-6 -right-2 flex items-center gap-3 rounded-full border border-hairline py-2.5 pl-2.5 pr-5 shadow-float md:-right-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream">
              <img src={asset("Studio.logoMono")} alt="" className="h-6 w-auto" />
            </span>
            <span className="leading-tight">
              <span className="font-display block text-[1.05rem] text-espresso"><SiteText id="Studio.2" /></span>
              <span className="eyebrow block text-[0.52rem] text-slate"><SiteText id="Studio.3" />{STUDIO.since}</span>
            </span>
          </div>
          <span className="absolute -left-4 top-16 hidden h-40 w-px bg-copper/50 md:block" aria-hidden />
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow><SiteText id="Studio.4" /></Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-lg mt-6 text-espresso"><SiteText id="Studio.5" /></h2>
            <p className="eyebrow mt-3 text-[0.62rem] text-copper-deep"><SiteText id="Studio.6" /></p>
            <blockquote className="font-display mt-8 border-l-2 border-copper pl-5 text-[1.6rem] italic leading-snug text-espresso md:text-[1.9rem]"><SiteText id="Studio.7" /></blockquote>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 text-[0.975rem] leading-[1.85] text-slate"><SiteText id="Studio.8" />{STUDIO.googleName}<SiteText id="Studio.9" />{STUDIO.since}<SiteText id="Studio.10" /></p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-[0.975rem] leading-[1.85] text-slate"><SiteText id="Studio.11" /></p>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[0.375rem] border border-hairline bg-hairline sm:grid-cols-2">
            {PROMISES.map((p, i) => (
              <Reveal key={p.title} delay={0.06 * i} className="bg-alabaster p-6">
                <p className="font-display text-[0.95rem] text-copper">0{i + 1}</p>
                <h3 className="font-display mt-2 text-[1.35rem] leading-tight text-espresso">{p.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-slate">{p.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink("Hello SN Design Studio, I'd like to schedule a studio visit at Isquare Corporate Park.")}
              target="_blank"
              rel="noreferrer"
              className={btn({ size: "lg" })}
            ><SiteText id="Studio.12" /><ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={STUDIO.phoneHref} className={btn({ variant: "outline", size: "lg" })}><SiteText id="Studio.13" />{STUDIO.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
