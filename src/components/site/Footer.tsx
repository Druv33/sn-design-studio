import { SiteText, useSiteContent } from "@/lib/site-content";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";


import { Instagram, Linkedin } from "lucide-react";
import { EASE, WhatsAppIcon } from "./ui";

export function Footer() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  return (
    <footer className="fluted-dark bg-espresso text-on-dark">
      <div className="overflow-hidden border-b border-hairline-light py-6">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...STUDIO.serviceAreas, ...STUDIO.serviceAreas].map((a, i) => (
            <span key={`${a}-${i}`} className="font-display flex items-center gap-10 text-[1.6rem] text-on-dark/70">
              {a} <span className="text-copper-light">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <img src={asset("Footer.logoFull")} alt={c("Footer.1")} className="h-24 w-auto" loading="lazy" />
          <p className="mt-6 max-w-sm text-[0.9rem] leading-[1.8] text-on-dark-muted"><SiteText id="Footer.2" />{STUDIO.since}.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow text-[0.58rem] text-copper-light"><SiteText id="Footer.3" /></p>
          <ul className="mt-5 grid gap-2.5 text-[0.9rem]">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-on-dark/80 transition-colors hover:text-copper-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="eyebrow text-[0.58rem] text-copper-light"><SiteText id="Footer.4" /></p>
          <address className="mt-5 text-[0.9rem] not-italic leading-[1.8] text-on-dark/80">
            {STUDIO.addressOneLine}
          </address>
          <a href={STUDIO.phoneHref} className="font-display mt-4 block text-[1.6rem] hover:text-copper-light">
            {STUDIO.phoneDisplay}
          </a>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <a
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[0.85rem] text-on-dark/80 hover:text-copper-light"
            >
              <Instagram className="h-4 w-4" /> {STUDIO.instagramHandle}
            </a>
            <a
              href={STUDIO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SN Interior Studio on LinkedIn"
              className="flex items-center gap-2 text-[0.85rem] text-on-dark/80 hover:text-copper-light"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
          <a
            href={STUDIO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[0.85rem] text-on-dark-muted underline-offset-4 hover:text-copper-light hover:underline"
          >
            {STUDIO.rating}★ · {STUDIO.reviewCount}<SiteText id="Footer.5" /></a>
        </div>
      </div>

      <div className="border-t border-hairline-light">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 pb-24 pt-6 text-[0.72rem] text-on-dark-muted md:flex-row md:justify-between md:px-10 md:pb-6">
          <p><SiteText id="Footer.6" /></p>
          <p><SiteText id="Footer.7" /></p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          key="ig"
          href={STUDIO.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="SN Interior Studio on Instagram"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed bottom-[5.25rem] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline-light bg-espresso text-cream shadow-float transition-transform duration-500 hover:-translate-y-0.5 sm:right-5"
        >
          <Instagram className="h-5 w-5" />
        </motion.a>
      ) : null}
      {show ? (
        <motion.a
          key="fab"
          href={whatsappLink("Hello SN Design Studio, I'd like to know more about your interior services.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with SN Design Studio on WhatsApp"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed bottom-4 right-4 z-40 inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full border border-hairline-light bg-sage text-[0.8rem] font-semibold text-cream shadow-float transition-transform duration-500 hover:-translate-y-0.5 sm:bottom-5 sm:right-5 sm:w-auto sm:pl-4 sm:pr-5"
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-5 sm:w-5" />
          <span className="hidden sm:inline"><SiteText id="Footer.8" /></span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
