import { SiteText, useSiteContent } from "@/lib/site-content";
import { ArrowUpRight } from "lucide-react";


import { cn } from "@/lib/utils";

import { ServiceIcons } from "./icons";
import { Reveal, SectionHeading } from "./ui";



export function Services() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  const SERVICES = content.services;
  return (
    <section id="services" className="fluted-dark relative bg-espresso py-24 text-on-dark md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            light
            eyebrow={c("Services.1")}
            title={
              <><SiteText id="Services.2" /><em className="text-copper-light"><SiteText id="Services.3" /></em>
              </>
            }
          />
          <Reveal className="max-w-sm text-[0.95rem] leading-[1.8] text-on-dark-muted lg:pb-3"><SiteText id="Services.4" /></Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-3 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ServiceIcons[s.icon];
            return (
              <Reveal
                key={s.title}
                delay={0.06 * i}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-[0.375rem] border border-hairline-light bg-espresso-soft p-7 transition-all duration-700 hover:border-copper/60 hover:shadow-copper",
                  s.className,
                )}
              >
                {s.image ? (
                  <>
                    <img
                      src={s.image}
                      alt={`${s.title} — SN Interior Studio, Ahmedabad`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-45 transition-all duration-[1400ms] group-hover:scale-105 group-hover:opacity-60"
                    />
                    <div className="bg-caption-veil absolute inset-0" />
                  </>
                ) : null}
                <div className="relative flex items-start justify-between">
                  <Icon className="text-copper-light" />
                  <span className="font-display text-lg text-on-dark-muted">0{i + 1}</span>
                </div>
                <div className="relative mt-10">
                  <h3 className={cn("font-display leading-[1.1]", s.image ? "text-[2rem] md:text-[2.4rem]" : "text-[1.6rem]")}>
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.875rem] leading-[1.7] text-on-dark/70">{s.body}</p>
                  <a
                    href={whatsappLink(s.cta ? `Hello SN Design Studio, I want a quote for ${s.title}.` : `Hello SN Design Studio, I'm interested in ${s.title}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.6rem] text-copper-light transition-colors hover:text-on-dark"
                  >
                    {s.cta ?? "Enquire"} <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
