import { animate, AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  AREA_MAX,
  AREA_MIN,
  estimate,
  estimateMessage,
  formatINR,
  PROPERTY_TYPES,
  SCOPES,
  SUGGESTED_AREA,
  TIER_NOTES,
  TIERS,
  type PropertyType,
  type Scope,
  type Tier,
} from "@/lib/estimator";
import { whatsappLink } from "@/lib/site";
import { btn, EASE, SectionHeading, WhatsAppIcon } from "./ui";

const STEPS = ["Property", "Spaces", "Finish", "Area"] as const;

function AnimatedINR({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration: 0.8,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value]);
  return <>{formatINR(Math.round(display / 10_000) * 10_000)}</>;
}

export function Estimator() {
  const [step, setStep] = useState(0);
  const [property, setProperty] = useState<PropertyType>("3 BHK");
  const [scopes, setScopes] = useState<Scope[]>(["Full Home Turnkey"]);
  const [tier, setTier] = useState<Tier>("Signature Premium");
  const [area, setArea] = useState(1500);

  const result = useMemo(() => estimate({ property, scopes, tier, area }), [property, scopes, tier, area]);

  const toggleScope = (s: Scope) => {
    setScopes((cur) => {
      if (s === "Full Home Turnkey") return cur.includes(s) ? [] : ["Full Home Turnkey"];
      const without = cur.filter((c) => c !== "Full Home Turnkey");
      return without.includes(s) ? without.filter((c) => c !== s) : [...without, s];
    });
  };

  const fill = ((area - AREA_MIN) / (AREA_MAX - AREA_MIN)) * 100;
  const message = result ? estimateMessage({ property, scopes, tier, area }, result) : "";

  return (
    <section id="estimator" className="fluted relative bg-sand py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          eyebrow="Interior Cost & Timeline Estimator"
          title={
            <>
              Know your budget <em className="text-copper-deep">before</em> the first meeting.
            </>
          }
          intro="Four quick choices. A realistic Ahmedabad price range and handover timeline — then an exact BOQ from our team on WhatsApp."
        />

        <div className="mt-14 grid overflow-hidden rounded-[0.5rem] border border-hairline bg-cream shadow-soft lg:grid-cols-[1.35fr_1fr]">
          {/* Steps */}
          <div className="p-6 md:p-12">
            <div className="flex items-center gap-2" role="tablist" aria-label="Estimator steps">
              {STEPS.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  role="tab"
                  aria-selected={step === i}
                  onClick={() => setStep(i)}
                  className="group flex flex-1 flex-col gap-2.5 text-left"
                >
                  <span className="relative h-[2px] w-full overflow-hidden bg-sand-deep">
                    <motion.span
                      className="absolute inset-y-0 left-0 bg-copper"
                      initial={false}
                      animate={{ width: i <= step ? "100%" : "0%" }}
                      transition={{ duration: 0.7, ease: EASE }}
                    />
                  </span>
                  <span
                    className={cn(
                      "eyebrow text-[0.56rem] transition-colors md:text-[0.62rem]",
                      i === step ? "text-espresso" : "text-slate/70",
                    )}
                  >
                    0{i + 1} <span className="hidden sm:inline">· {s}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="relative mt-10 min-h-[330px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  {step === 0 && (
                    <>
                      <h3 className="display-md text-espresso">What are we designing?</h3>
                      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {PROPERTY_TYPES.map((p) => (
                          <Choice
                            key={p}
                            active={property === p}
                            onClick={() => {
                              setProperty(p);
                              setArea(SUGGESTED_AREA[p]);
                            }}
                          >
                            {p}
                          </Choice>
                        ))}
                      </div>
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <h3 className="display-md text-espresso">Which spaces?</h3>
                      <p className="mt-2 text-sm text-slate">Pick the full home, or any combination of rooms.</p>
                      <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {SCOPES.map((s) => (
                          <Choice key={s} active={scopes.includes(s)} onClick={() => toggleScope(s)} check>
                            {s}
                          </Choice>
                        ))}
                      </div>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <h3 className="display-md text-espresso">Choose your finish.</h3>
                      <div className="mt-7 grid gap-3">
                        {TIERS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTier(t)}
                            className={cn(
                              "flex items-start justify-between gap-4 rounded-[0.375rem] border p-5 text-left transition-all duration-500",
                              tier === t
                                ? "border-copper bg-alabaster shadow-copper"
                                : "border-hairline hover:border-copper/50",
                            )}
                          >
                            <span>
                              <span className="font-display block text-[1.35rem] leading-tight text-espresso">{t}</span>
                              <span className="mt-1 block text-[0.8rem] leading-relaxed text-slate">{TIER_NOTES[t]}</span>
                            </span>
                            <Dot active={tier === t} />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <h3 className="display-md text-espresso">Approximate carpet area.</h3>
                      <p className="font-display mt-10 text-[3.5rem] leading-none text-espresso md:text-[4.5rem]">
                        {area.toLocaleString("en-IN")}
                        <span className="ml-2 font-sans text-sm text-slate">sq. ft.</span>
                      </p>
                      <input
                        type="range"
                        min={AREA_MIN}
                        max={AREA_MAX}
                        step={50}
                        value={area}
                        onChange={(e) => setArea(Number(e.target.value))}
                        aria-label="Carpet area in square feet"
                        className="sn-range mt-10"
                        style={{ ["--fill" as string]: `${fill}%` }}
                      />
                      <div className="eyebrow mt-4 flex justify-between text-[0.58rem] text-slate">
                        <span>{AREA_MIN} sq. ft.</span>
                        <span>{AREA_MAX.toLocaleString("en-IN")} sq. ft.</span>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className={btn({ variant: "outline", size: "sm" })}
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" onClick={() => setStep((s) => s + 1)} className={btn({ variant: "dark", size: "sm" })}>
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <a href="#estimate-result" className={cn(btn({ variant: "dark", size: "sm" }), "lg:hidden")}>
                  See estimate <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Result */}
          <div
            id="estimate-result"
            className="fluted-dark relative flex flex-col justify-between gap-10 bg-espresso p-6 text-on-dark md:p-12"
          >
            <div>
              <p className="eyebrow text-copper-light">Your live estimate</p>
              {result ? (
                <>
                  <p className="font-display mt-6 text-[2.6rem] leading-none sm:text-[3.4rem] lg:text-[3rem] xl:text-[3.6rem]">
                    <AnimatedINR value={result.low} />
                    <span className="mx-2 text-on-dark-muted">–</span>
                    <AnimatedINR value={result.high} />
                  </p>
                  <div className="mt-8 grid grid-cols-2 border-y border-hairline-light">
                    <div className="border-r border-hairline-light py-5 pr-4">
                      <p className="eyebrow text-[0.56rem] text-on-dark-muted">Handover</p>
                      <p className="font-display mt-2 text-[1.75rem] leading-none">
                        {result.daysLow}–{result.daysHigh} <span className="font-sans text-xs">days</span>
                      </p>
                    </div>
                    <div className="py-5 pl-5">
                      <p className="eyebrow text-[0.56rem] text-on-dark-muted">Finish</p>
                      <p className="mt-2 text-sm leading-snug">{tier}</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-2 text-[0.8rem] text-on-dark/75">
                    <li>
                      {property} · {area.toLocaleString("en-IN")} sq. ft.
                    </li>
                    <li>{scopes.join(" · ")}</li>
                  </ul>
                </>
              ) : (
                <p className="font-display mt-6 text-[1.8rem] leading-tight text-on-dark/80">
                  Select at least one space to see your estimate.
                </p>
              )}
            </div>

            <div>
              <a
                href={result ? whatsappLink(message) : "#estimator"}
                target={result ? "_blank" : undefined}
                rel="noreferrer"
                aria-disabled={!result}
                className={cn(btn({ size: "lg" }), "w-full whitespace-normal text-center", !result && "opacity-50")}
              >
                <WhatsAppIcon /> Get Exact BOQ &amp; Floorplan Review
              </a>
              <p className="mt-4 text-[0.72rem] leading-relaxed text-on-dark-muted">
                Indicative range for Ahmedabad, 2026. Your final quote follows a free site visit and a line-by-line
                BOQ — no hidden costs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
        active ? "border-copper bg-copper text-cream" : "border-espresso/25",
      )}
    >
      {active ? <Check className="h-3 w-3" strokeWidth={2.5} /> : null}
    </span>
  );
}

function Choice({
  active,
  onClick,
  children,
  check,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  check?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex min-h-14 items-center justify-between gap-3 rounded-[0.375rem] border px-4 py-3.5 text-left text-[0.875rem] font-medium transition-all duration-500",
        active
          ? "border-copper bg-alabaster text-espresso shadow-copper"
          : "border-hairline text-espresso/80 hover:border-copper/50",
      )}
    >
      {children}
      {check ? <Dot active={active} /> : null}
    </button>
  );
}
