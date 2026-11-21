import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal, SectionHeading } from "./ui";

const STEPS = [
  {
    title: "Discovery & Site Audit",
    body: "Meet us at the Science City studio or on site. We measure, listen to how your family lives, and agree a brief and budget.",
    meta: "Week 1",
  },
  {
    title: "Space Planning & 3D Concepts",
    body: "Furniture layouts and photorealistic 3D views of every room — revised until it feels exactly like yours.",
    meta: "Week 2–3",
  },
  {
    title: "Material Library & Transparent BOQ",
    body: "Touch real laminates, veneers and stones. You approve a line-by-line BOQ — the number you sign is the number you pay.",
    meta: "Week 3–4",
  },
  {
    title: "Craftsmanship & Site Supervision",
    body: "Factory-finish millwork and on-site work led by a dedicated supervisor, with scheduled progress updates.",
    meta: "Execution",
  },
  {
    title: "Styling, Quality Audit & Handover",
    body: "Snag-list audit, deep cleaning, final styling — then the keys, on the date we promised, with post-handover support.",
    meta: "Handover",
  },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="process" className="bg-alabaster py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          eyebrow="The 5-Step Turnkey Process"
          title={
            <>
              Calm, <em className="text-copper-deep">accountable</em> and on schedule.
            </>
          }
          intro="A clear path from first conversation to key handover — transparent BOQs, scheduled updates and one team responsible for all of it."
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
