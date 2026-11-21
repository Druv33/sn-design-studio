import { ArrowUpRight } from "lucide-react";
import founder from "@/assets/brand/founder-portrait.jpg.asset.json";
import logoMono from "@/assets/brand/logo-mono.webp.asset.json";
import { STUDIO, whatsappLink } from "@/lib/site";
import { btn, Eyebrow, Reveal } from "./ui";

const PROMISES = [
  { title: "Zero Hidden Costs", body: "Detailed, itemised BOQs before work begins." },
  { title: "Dedicated Site Supervision", body: "One accountable lead on site, every day." },
  { title: "Factory-Finish Millwork", body: "Precision-cut joinery with branded hardware." },
  { title: "Post-Handover Support", body: "We stay reachable long after the keys." },
];

export function Studio() {
  return (
    <section id="studio" className="grain relative overflow-hidden bg-sand py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 md:px-10 lg:grid-cols-2 lg:gap-24">
        <Reveal y={50} className="relative mx-auto w-full max-w-[520px]">
          <div className="rounded-arch overflow-hidden border-[10px] border-cream bg-cream shadow-soft">
            <img
              src={founder.url}
              alt="Bhupesh Siyag, founder and principal designer of SN Design Studio"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="glass absolute -bottom-6 -right-2 flex items-center gap-3 rounded-full border border-hairline py-2.5 pl-2.5 pr-5 shadow-float md:-right-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream">
              <img src={logoMono.url} alt="" className="h-6 w-auto" />
            </span>
            <span className="leading-tight">
              <span className="font-display block text-[1.05rem] text-espresso">SN Design Studio</span>
              <span className="eyebrow block text-[0.52rem] text-slate">Ahmedabad · Since {STUDIO.since}</span>
            </span>
          </div>
          <span className="absolute -left-4 top-16 hidden h-40 w-px bg-copper/50 md:block" aria-hidden />
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Meet the Founder</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-lg mt-6 text-espresso">
              Bhupesh Siyag
            </h2>
            <p className="eyebrow mt-3 text-[0.62rem] text-copper-deep">Founder &amp; Principal Designer</p>
            <blockquote className="font-display mt-8 border-l-2 border-copper pl-5 text-[1.6rem] italic leading-snug text-espresso md:text-[1.9rem]">
              “Minimalistic yet elegant. Functional yet classy.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 text-[0.975rem] leading-[1.85] text-slate">
              Bhupesh Siyag started SN Design Studio — {STUDIO.googleName} on Google — in {STUDIO.since} with one belief:
              a beautiful home should also be easy to live in. He designs each home around the family in it, the way
              they cook, pray, rest and host, before choosing a single material.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-[0.975rem] leading-[1.85] text-slate">
              Design is only half the promise. From the first 3D view to the last cushion, Bhupesh personally reviews
              every site, so the carpentry, lighting and finishes you approve are exactly what you receive.
            </p>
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
            >
              Schedule a Studio Visit <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={STUDIO.phoneHref} className={btn({ variant: "outline", size: "lg" })}>
              Call {STUDIO.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
