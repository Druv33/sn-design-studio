import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import living from "@/assets/projects/living-wavy-ring-chandelier.jpg.asset.json";
import kitchen from "@/assets/projects/kitchen-taupe-fluted-copper.jpg.asset.json";
import bedroom from "@/assets/projects/bedroom-palm-mural-wide.jpg.asset.json";
import foyer from "@/assets/projects/foyer-sage-neoclassical-door.jpg.asset.json";
import { STUDIO } from "@/lib/site";
import { cn } from "@/lib/utils";
import { btn, EASE } from "./ui";

const SLIDES = [
  { src: living.url, word: "Living Room", alt: "Sage bouclé living room with a sculptural ring chandelier and oak TV wall" },
  { src: kitchen.url, word: "Kitchen", alt: "Greige modular kitchen with fluted upper cabinets and copper handles" },
  { src: bedroom.url, word: "Bedroom", alt: "Bedroom with an arched palm mural and tan upholstered headboard" },
  { src: foyer.url, word: "Entrance", alt: "Sage carved entrance door with matching foyer cabinetry" },
] as const;

const SLIDE_MS = 5500;

const TRUST = [
  `${STUDIO.rating}★ Google Rating`,
  `${STUDIO.reviewCount} Google Reviews`,
  "End-to-End Turnkey Execution",
  "Bespoke Millwork & Styling",
  "On-Time Handover",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduce]);

  const slide = SLIDES[active] ?? SLIDES[0];

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-espresso">
      {/* Crossfading slideshow of real projects */}
      <motion.div style={{ y }} className="absolute inset-0">
        {SLIDES.map((s, i) => (
          <motion.img
            key={s.src}
            src={s.src}
            alt={i === active ? s.alt : ""}
            aria-hidden={i !== active}
            fetchPriority={i === 0 ? "high" : "low"}
            className="absolute inset-0 h-full w-full object-cover object-center"
            initial={false}
            animate={{
              opacity: i === active ? 1 : 0,
              scale: i === active ? 1 : 1.12,
            }}
            transition={{
              opacity: { duration: 1.6, ease: "easeInOut" },
              scale: { duration: i === active ? SLIDE_MS / 1000 + 1.6 : 1.6, ease: "linear" },
            }}
          />
        ))}
      </motion.div>
      <div className="bg-hero-veil absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-espresso/90 via-espresso/45 to-transparent md:h-1/2" />

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-24 pt-24 md:px-10 md:pb-32"
      >
        <motion.a
          href={STUDIO.mapsUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
          className="glass-dark mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-hairline-light px-3.5 py-1.5 text-[0.68rem] font-medium tracking-[0.06em] text-on-dark md:mb-7 md:px-4 md:py-2 md:text-[0.72rem]"
        >
          <Star className="h-3 w-3 fill-copper-light text-copper-light" />
          <span className="whitespace-nowrap">
            {STUDIO.rating} <span className="hidden sm:inline">Rated on </span>Google
          </span>
          <span className="h-3 w-px bg-on-dark/30" />
          <span className="whitespace-nowrap">Science City, Ahmedabad</span>
        </motion.a>

        <h1 className="font-display max-w-5xl text-[2.7rem] leading-[1] tracking-[-0.02em] text-on-dark sm:text-[3.6rem] md:text-[5.2rem] lg:text-[6.6rem]">
          {["Timeless spaces,", "crafted for your"].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 1.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
          <span className="relative block h-[1.08em] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.em
                key={slide.word}
                className="absolute left-0 top-0 block whitespace-nowrap text-copper-light"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                {slide.word}.
              </motion.em>
            </AnimatePresence>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.6 }}
          className="mt-5 flex flex-col gap-6 md:mt-7 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-[0.9rem] leading-[1.6] text-on-dark/80 md:text-[0.95rem] md:leading-[1.75]">
            Turnkey luxury interiors in Ahmedabad
            <span className="hidden md:inline"> — warm architectural minimalism, crafted with precision</span>.
          </p>
          <div className="flex items-center gap-5 sm:gap-3">
            <a href="#estimator" className={cn(btn({ size: "lg" }), "flex-1 px-6 sm:flex-none")}>
              Get Cost Estimate
              <ArrowDownRight className="h-4 w-4 transition-transform duration-500 group-hover/btn:rotate-[-45deg]" />
            </a>
            <a
              href="#portfolio"
              className="group inline-flex shrink-0 items-center gap-2 text-[0.8rem] font-semibold tracking-[0.04em] text-on-dark sm:hidden"
            >
              Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a href="#portfolio" className={cn(btn({ variant: "glass", size: "lg" }), "hidden sm:inline-flex")}>
              Explore Real Projects
            </a>
          </div>

          {/* Slide indicator */}
          <div className="flex items-center gap-2 md:hidden" aria-hidden>
            {SLIDES.map((s, i) => (
              <span key={s.src} className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-on-dark/20">
                {i === active ? (
                  <motion.span
                    key={`p-${active}`}
                    className="absolute inset-0 origin-left bg-copper-light"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduce ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                  />
                ) : null}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Desktop slide counter */}
      <div className="absolute right-10 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex" aria-hidden>
        <span className="eyebrow text-[0.62rem] text-on-dark/70">
          0{active + 1} / 0{SLIDES.length} · {slide.word}
        </span>
        <div className="flex gap-2">
          {SLIDES.map((s, i) => (
            <span key={s.src} className="relative h-[2px] w-10 overflow-hidden bg-on-dark/20">
              {i === active ? (
                <motion.span
                  key={`d-${active}`}
                  className="absolute inset-0 origin-left bg-copper-light"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                />
              ) : null}
            </span>
          ))}
        </div>
      </div>

      {/* Auto-scrolling trust strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.9 }}
        className="glass-dark absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-hairline-light"
      >
        <div className="animate-marquee flex w-max items-center py-3.5 md:py-4">
          {[...TRUST, ...TRUST].map((t, i) => (
            <span
              key={`${t}-${i}`}
              aria-hidden={i >= TRUST.length}
              className="eyebrow flex shrink-0 items-center gap-3 px-6 text-[0.6rem] text-on-dark/85 md:px-10"
            >
              <span className="h-1 w-1 rotate-45 bg-copper-light" />
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
