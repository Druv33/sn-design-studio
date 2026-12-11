import { HANDOVER_MOMENTS, type HandoverMoment } from "@/lib/client-media";
import { useSiteContent } from "@/lib/site-content";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Heart, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { btn, EASE, Reveal, SectionHeading, WhatsAppIcon } from "./ui";

export function HappyClients() {
  const { whatsappLink } = useSiteContent();
  const [active, setActive] = useState<HandoverMoment | null>(null);

  return (
    <section id="handovers" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Happy Homes & Handovers"
            title={
              <>
                Real families,{" "}
                <em className="text-copper-deep">real handovers</em>
              </>
            }
            intro="The best part of turnkey design is handover day — seeing Ahmedabad families settle into spaces shaped around how they live."
          />
          <Reveal className="lg:pb-2">
            <a
              href={whatsappLink(
                "Hello SN Interior Studio, I'd love to plan our home interiors with your team.",
              )}
              target="_blank"
              rel="noreferrer"
              className={btn({ variant: "outline" })}
            >
              <WhatsAppIcon />
              Start Your Home Journey
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[210px] grid-cols-2 gap-3 sm:auto-rows-[250px] md:gap-5 lg:grid-cols-4">
          {HANDOVER_MOMENTS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={0.05 * idx}
              className={cn(
                item.aspect === "landscape" ? "col-span-2 row-span-1 sm:row-span-2" : "row-span-2",
              )}
            >
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group relative block h-full w-full overflow-hidden rounded-[0.5rem] bg-sand text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                aria-label={`View handover moment: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="bg-caption-veil absolute inset-0 opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1 text-[0.6rem] font-medium tracking-[0.06em] uppercase text-espresso">
                  <Heart className="h-3 w-3 fill-copper text-copper" />
                  {item.location}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <p className="font-display text-[1.1rem] leading-tight text-on-dark md:text-[1.35rem]">
                    {item.title}
                  </p>
                  <p className="mt-1 hidden text-[0.78rem] leading-relaxed text-on-dark/75 sm:block">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            key="handover-modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-espresso/95 p-4 text-on-dark backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => setActive(null)}
          >
            <div
              className="relative max-w-3xl overflow-hidden rounded-[0.75rem] border border-hairline-light bg-espresso"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close photo"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/75 text-on-dark hover:bg-copper"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={active.image}
                alt={active.title}
                className="max-h-[72svh] w-full object-contain bg-black"
              />
              <div className="p-6">
                <p className="eyebrow text-[0.58rem] text-copper-light">{active.location}</p>
                <h3 className="font-display mt-1 text-2xl text-on-dark">{active.title}</h3>
                <p className="mt-2 text-sm text-on-dark/75">{active.caption}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
