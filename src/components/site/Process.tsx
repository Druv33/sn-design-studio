import { SiteText, useSiteContent } from "@/lib/site-content";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal, SectionHeading } from "./ui";



export function Process() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  const STEPS = content.process;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="process" className="bg-alabaster py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          eyebrow={c("Process.1")}
          title={
            <><SiteText id="Process.2" /><em className="text-copper-deep"><SiteText id="Process.3" /></em><SiteText id="Process.4" /></>
          }
          intro={c("Process.5")}
        />

        <ol ref={ref} className="relative mt-16 grid gap-0 lg:mt-24 lg:grid-cols-5 lg:gap-6">
          {/* progress rails */}
          <span className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-hairline lg:hidden" aria-hidden />
          <motion.span
            style={{ scaleY: progress }}
            className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-copper lg:hidden"
            aria-hidden
          />
          <span className="absolute left-0 top-[11px] hidden h-px w-full bg-hairline lg:block" aria-hidden />
          <motion.span
            style={{ scaleX: progress }}
            className="absolute left-0 top-[11px] hidden h-px w-full origin-left bg-copper lg:block"
            aria-hidden
          />

          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="relative pb-12 pl-12 lg:pb-0 lg:pl-0 lg:pt-14">
              <span className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-copper bg-alabaster">
                <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              </span>
              <p className="font-display text-[3.25rem] leading-none text-copper">0{i + 1}</p>
              <p className="eyebrow mt-4 text-[0.58rem] text-slate">{s.meta}</p>
              <h3 className="font-display mt-3 text-[1.5rem] leading-[1.15] text-espresso">{s.title}</h3>
              <p className="mt-3 text-[0.875rem] leading-[1.75] text-slate">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
