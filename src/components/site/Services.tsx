import { SiteText, useSiteContent } from "@/lib/site-content";
import { CORE_SERVICE_DISCIPLINES, type CoreServiceDiscipline } from "@/lib/client-media";
import {
  ArrowUpRight,
  Box,
  Building2,
  Home,
  KeyRound,
  LayoutGrid,
  MessageSquare,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { ServiceIcons } from "./icons";
import { Reveal, SectionHeading } from "./ui";

const DISCIPLINE_ICONS: Record<CoreServiceDiscipline["iconKey"], typeof Home> = {
  residential: Home,
  commercial: Building2,
  turnkey: KeyRound,
  modular: LayoutGrid,
  design3d: Box,
  consulting: MessageSquare,
};

export function Services() {
  const content = useSiteContent();
  const { whatsappLink, text: c } = content;
  const SERVICES = content.services;

  return (
    <section id="services" className="fluted-dark relative bg-espresso py-24 text-on-dark md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            light
            eyebrow={c("Services.1")}
            title={
              <>
                <SiteText id="Services.2" />
                <em className="text-copper-light">
                  <SiteText id="Services.3" />
                </em>
              </>
            }
          />
          <Reveal className="max-w-sm text-[0.95rem] leading-[1.8] text-on-dark-muted lg:pb-3">
            <SiteText id="Services.4" />
          </Reveal>
        </div>

        {/* 6 Core Capabilities Grid (Residential, Commercial, Turnkey, Modular, 2D/3D, Consulting) */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICE_DISCIPLINES.map((item, idx) => {
            const Icon = DISCIPLINE_ICONS[item.iconKey];
            return (
              <Reveal
                key={item.id}
                delay={0.04 * idx}
                className="group flex flex-col justify-between rounded-[0.5rem] border border-hairline-light bg-espresso-soft/90 p-6 transition-all duration-500 hover:border-copper/60 hover:bg-espresso-soft md:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-copper-light transition-colors group-hover:border-copper-light group-hover:bg-copper/15">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-base text-on-dark-muted/80">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-[1.55rem] leading-tight text-on-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-[1.65] text-on-dark/70">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-5 border-t border-hairline-light/70 pt-4">
                  <a
                    href="#portfolio"
                    className="eyebrow inline-flex items-center gap-1.5 text-[0.58rem] text-on-dark/80 transition-colors hover:text-copper-light"
                  >
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={whatsappLink(
                      `Hello SN Interior Studio, I'd like to enquire about ${item.title}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow inline-flex items-center gap-1.5 text-[0.58rem] text-copper-light transition-colors hover:text-on-dark"
                  >
                    <MessageSquare className="h-3 w-3" />
                    Enquire
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Editorial Numbered Service Showcase Rows */}
        <div className="mt-16 divide-y divide-hairline-light border-y border-hairline-light">
          {CORE_SERVICE_DISCIPLINES.slice(0, 4).map((item, idx) => (
            <Reveal
              key={`${item.id}-row`}
              delay={0.04 * idx}
              className="grid gap-4 py-7 md:grid-cols-[80px_1fr_auto] md:items-center md:gap-8 md:py-9"
            >
              <span className="font-display text-2xl italic text-copper-light/90">
                {item.number}
              </span>
              <div>
                <h3 className="font-display text-[1.75rem] leading-tight text-on-dark md:text-[2.15rem]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[0.9rem] leading-[1.75] text-on-dark/70">
                  {item.editorialDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2 md:justify-end md:pt-0">
                <a
                  href="#portfolio"
                  className="eyebrow inline-flex items-center gap-1.5 text-[0.6rem] text-on-dark transition-colors hover:text-copper-light"
                >
                  Explore <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={whatsappLink(
                    `Hello SN Interior Studio, I'd like a quote for ${item.title}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-hairline-light px-4 py-2 text-[0.58rem] text-copper-light transition-colors hover:border-copper-light hover:bg-copper/15 hover:text-on-dark"
                >
                  Enquire
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Visual Signature Service Cards */}
        <div className="mt-16 grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-3 lg:grid-cols-4">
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
                  <h3
                    className={cn(
                      "font-display leading-[1.1]",
                      s.image ? "text-[2rem] md:text-[2.4rem]" : "text-[1.6rem]",
                    )}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.875rem] leading-[1.7] text-on-dark/70">
                    {s.body}
                  </p>
                  <a
                    href={whatsappLink(
                      s.cta
                        ? `Hello SN Design Studio, I want a quote for ${s.title}.`
                        : `Hello SN Design Studio, I'm interested in ${s.title}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.6rem] text-copper-light transition-colors hover:text-on-dark"
                  >
                    {s.cta ?? "Enquire"}{" "}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
