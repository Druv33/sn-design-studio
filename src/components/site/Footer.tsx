import { SiteText, useSiteContent } from "@/lib/site-content";
import { STUDIO as STATIC_STUDIO } from "@/lib/site";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Instagram, Linkedin, Mail } from "lucide-react";
import { EASE } from "./ui";

function ColorfulInstagramIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sn-ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="url(#sn-ig-grad)"
        strokeWidth="2.2"
      />
      <circle cx="12" cy="12" r="4.3" stroke="url(#sn-ig-grad)" strokeWidth="2.2" />
      <circle cx="17.3" cy="6.7" r="1.35" fill="url(#sn-ig-grad)" />
    </svg>
  );
}

function ColorfulWhatsAppIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        fill="#25D366"
        d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.59 4.47 1.71 6.41L3.1 28.9l6.66-1.75A12.76 12.76 0 0 0 16.01 28.8c7.07 0 12.8-5.73 12.8-12.8S23.08 3.2 16.01 3.2Zm0 23.38c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.95 1.04 1.05-3.85-.27-.42a10.56 10.56 0 0 1-1.63-5.54c0-5.84 4.75-10.58 10.59-10.58 2.83 0 5.49 1.1 7.49 3.1a10.52 10.52 0 0 1 3.1 7.48c0 5.84-4.75 10.58-10.58 10.58Zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.58-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
      />
    </svg>
  );
}

export function Footer() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, text: c, asset } = content;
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
          <p className="mt-6 max-w-sm text-[0.9rem] leading-[1.8] text-on-dark-muted">
            <SiteText id="Footer.2" />
            {STUDIO.since}.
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
          <a
            href={STATIC_STUDIO.emailHref}
            className="mt-2 inline-flex items-center gap-2 text-[0.85rem] text-on-dark/80 hover:text-copper-light"
          >
            <Mail className="h-4 w-4 shrink-0" /> {STATIC_STUDIO.email}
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
            {STUDIO.rating}★ · {STUDIO.reviewCount}
            <SiteText id="Footer.5" />
          </a>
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
  const { STUDIO, whatsappLink } = content;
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
          className="fixed bottom-[4.9rem] right-3.5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-white shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.22)] sm:bottom-[5.25rem] sm:right-5"
        >
          <ColorfulInstagramIcon className="h-7 w-7" />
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
          className="fixed bottom-4 right-3.5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-xl border border-black/10 bg-white text-[0.8rem] font-semibold text-espresso shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.22)] sm:bottom-5 sm:right-5 sm:w-auto sm:pl-3 sm:pr-4"
        >
          <ColorfulWhatsAppIcon className="h-7 w-7 shrink-0" />
          <span className="hidden sm:inline"><SiteText id="Footer.8" /></span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
