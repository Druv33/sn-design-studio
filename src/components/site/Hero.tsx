import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Star } from "lucide-react";
import { useRef } from "react";
import hero from "@/assets/projects/living-wavy-ring-chandelier.jpg.asset.json";
import { STUDIO } from "@/lib/site";
import { btn, EASE } from "./ui";

const TRUST = [
  `${STUDIO.rating}★ Google Rating`,
  "End-to-End Turnkey Execution",
  "Bespoke Millwork & Styling",
  "On-Time Handover",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-espresso">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={hero.url}
          alt="Signature SN Design Studio living room with sage bouclé sofas, sculptural ring chandelier and oak veneer TV wall"
          className="animate-ken-burns h-full w-full object-cover object-[50%_40%]"
          fetchPriority="high"
        />
      </motion.div>
      <div className="bg-hero-veil absolute inset-0" />

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-36 md:px-10 md:pb-40"
      >
        <motion.a
          href={STUDIO.mapsUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
          className="glass-dark mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-hairline-light px-4 py-2 text-[0.72rem] font-medium tracking-[0.06em] text-on-dark"
        >
          <Star className="h-3.5 w-3.5 fill-copper-light text-copper-light" />
          <span className="whitespace-nowrap">
            {STUDIO.rating}★ <span className="hidden sm:inline">Rated on </span>Google
          </span>
          <span className="h-3 w-px bg-on-dark/30" />
          <span className="whitespace-nowrap">Science City, Ahmedabad</span>
        </motion.a>

        <h1 className="display-xl max-w-5xl text-on-dark">
          {["Timeless Spaces.", "Crafted Around", "Your Life."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 1.15 + i * 0.12 }}
              >
                {i === 1 ? (
                  <>
                    <em className="text-copper-light">Crafted</em> Around
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.6 }}
          className="mt-7 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-[0.95rem] leading-[1.75] text-on-dark/80">
            Bespoke residential &amp; turnkey interior design in Ahmedabad — blending warm architectural
            minimalism with precision craftsmanship.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#estimator" className={btn({ size: "lg" })}>
              Calculate Interior Cost
              <ArrowDownRight className="h-4 w-4 transition-transform duration-500 group-hover/btn:rotate-[-45deg]" />
            </a>
            <a href="#portfolio" className={btn({ variant: "glass", size: "lg" })}>
              Explore Real Projects
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.9 }}
        className="absolute inset-x-0 bottom-0 z-10 border-t border-hairline-light glass-dark"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1400px] items-center gap-8 overflow-x-auto px-5 py-4 md:justify-between md:px-10">
          {TRUST.map((t, i) => (
            <span key={t} className="eyebrow flex shrink-0 items-center gap-3 text-[0.62rem] text-on-dark/85">
              <span className="font-display text-sm normal-case tracking-normal text-copper-light">0{i + 1}</span>
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
