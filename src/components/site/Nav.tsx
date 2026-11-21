import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import logoMono from "@/assets/brand/logo-mono.webp.asset.json";
import logoMonoFlat from "@/assets/brand/logo-mono-flat.webp.asset.json";
import { cn } from "@/lib/utils";
import { NAV_LINKS, STUDIO, whatsappLink } from "@/lib/site";
import { btn, EASE, WhatsAppIcon } from "./ui";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "glass border-b border-hairline py-2.5" : "py-4 md:py-6",
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="SN Design Studio — home">
            <img
              src={light ? logoMonoFlat.url : logoMono.url}
              alt=""
              width={44}
              height={39}
              className="h-9 w-auto md:h-10"
            />
            <span className="leading-none">
              <span
                className={cn(
                  "font-display block text-[1.3rem] tracking-[0.01em] transition-colors duration-500",
                  light ? "text-on-dark" : "text-espresso",
                )}
              >
                SN Design Studio
              </span>
              <span
                className={cn(
                  "eyebrow mt-1 block text-[0.56rem] tracking-[0.3em] transition-colors duration-500",
                  light ? "text-on-dark-muted" : "text-slate",
                )}
              >
                Interiors · Ahmedabad
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={cn(
                  "group relative text-[0.8rem] font-medium tracking-[0.04em] transition-colors duration-500",
                  light ? "text-on-dark/85 hover:text-on-dark" : "text-espresso/80 hover:text-espresso",
                )}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-copper transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              href={STUDIO.phoneHref}
              aria-label={`Call ${STUDIO.phoneDisplay}`}
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 md:inline-flex",
                light
                  ? "border-hairline-light text-on-dark hover:border-copper-light"
                  : "border-hairline text-espresso hover:border-copper hover:text-copper-deep",
              )}
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a href="#contact" className={cn(btn({ size: "sm" }), "hidden sm:inline-flex")}>
              Book Free Consultation
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden",
                light ? "border-hairline-light text-on-dark" : "border-hairline text-espresso",
              )}
            >
              <Menu className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="drawer"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-espresso/50"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="fluted-dark absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-espresso px-7 pb-8 pt-6 text-on-dark"
            >
              <div className="flex items-center justify-between">
                <img src={logoMonoFlat.url} alt="SN Design Studio" className="h-10 w-auto" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-light"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
              <nav className="mt-12 flex flex-col" aria-label="Mobile">
                {NAV_LINKS.map((l, i) => (
                  <motion.a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                    className="flex items-baseline justify-between border-b border-hairline-light py-4"
                  >
                    <span className="font-display text-[2rem] leading-none">{l.label}</span>
                    <span className="eyebrow text-copper-light">0{i + 1}</span>
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 pt-10">
                <a href={STUDIO.phoneHref} className={btn({ variant: "outlineLight", size: "lg" })}>
                  <Phone className="h-4 w-4" strokeWidth={1.5} /> Call {STUDIO.phoneDisplay}
                </a>
                <a
                  href={whatsappLink("Hello SN Design Studio, I'd like to discuss interiors for my home.")}
                  target="_blank"
                  rel="noreferrer"
                  className={btn({ variant: "copper", size: "lg" })}
                >
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
                <p className="eyebrow mt-4 text-center text-[0.6rem] text-on-dark-muted">
                  {STUDIO.rating}★ on Google · Science City, Ahmedabad
                </p>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
