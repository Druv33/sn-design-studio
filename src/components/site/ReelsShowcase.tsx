import { useSiteContent } from "@/lib/site-content";
import { VIDEO_REELS, type VideoReel } from "@/lib/client-media";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { btn, EASE, Reveal, SectionHeading, WhatsAppIcon } from "./ui";

export function ReelsShowcase() {
  const { STUDIO, whatsappLink } = useSiteContent();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section id="reels" className="bg-sand/70 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Site Walkthroughs & Reels"
            title={
              <>
                Step inside our{" "}
                <em className="text-copper-deep">real homes</em> in motion
              </>
            }
            intro="Short walkthroughs of finished rooms, bespoke mandir reveals, and behind-the-scenes material selection from our active sites in Ahmedabad."
          />
          <Reveal className="lg:pb-2">
            <a
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className={btn({ variant: "outline" })}
            >
              <Instagram className="h-4 w-4" />
              Follow {STUDIO.instagramHandle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-6">
          {VIDEO_REELS.map((reel, idx) => (
            <Reveal
              key={reel.id}
              delay={0.05 * idx}
              className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto"
            >
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Play video: ${reel.title}`}
                className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[0.5rem] bg-espresso text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                <img
                  src={reel.poster}
                  alt={reel.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="bg-caption-veil absolute inset-0 opacity-85 transition-opacity duration-500 group-hover:opacity-95" />

                {/* Top row: tag + Instagram pill */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-espresso/70 px-2.5 py-1 text-[0.58rem] font-medium tracking-[0.08em] uppercase text-on-dark backdrop-blur-sm">
                    {reel.tag}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cream/90 text-espresso shadow-sm">
                    <Instagram className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Center play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-cream/40 bg-cream/90 text-espresso shadow-float transition-all duration-500 group-hover:scale-110 group-hover:bg-copper group-hover:text-cream">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>

                {/* Bottom info */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="eyebrow text-[0.54rem] text-copper-light">
                    {reel.duration} · Video Tour
                  </p>
                  <p className="font-display mt-1 text-[1.1rem] leading-snug text-on-dark">
                    {reel.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-[0.85rem] text-slate">
          <p>
            Tap any reel to watch with sound — every video is filmed on our real Ahmedabad sites.
          </p>
          <a
            href={whatsappLink(
              "Hello SN Interior Studio, I watched your home walkthrough reels and would love to discuss my interior project.",
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium text-copper-deep hover:text-espresso"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Ask about a similar home
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>

      <ReelLightbox
        index={activeIdx}
        reels={VIDEO_REELS}
        onClose={() => setActiveIdx(null)}
        onNavigate={setActiveIdx}
      />
    </section>
  );
}

function ReelLightbox({
  index,
  reels,
  onClose,
  onNavigate,
}: {
  index: number | null;
  reels: VideoReel[];
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const { STUDIO, whatsappLink } = useSiteContent();
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reel = index === null ? undefined : reels[index];

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onNavigate((index + dir + reels.length) % reels.length);
    },
    [index, onNavigate, reels.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, go, onClose]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted, index]);

  return (
    <AnimatePresence>
      {reel ? (
        <motion.div
          key="reel-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={reel.title}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-espresso/95 p-4 text-on-dark backdrop-blur-md md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={onClose}
        >
          <div
            className="relative grid w-full max-w-[920px] items-center gap-6 md:grid-cols-[minmax(0,380px)_1fr] md:gap-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video Frame */}
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[0.75rem] border border-hairline-light bg-black shadow-float md:max-w-[380px]">
              <video
                ref={videoRef}
                key={reel.id}
                src={reel.video}
                poster={reel.poster}
                autoPlay
                loop
                playsInline
                muted={muted}
                controls
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/75 text-on-dark backdrop-blur-sm hover:bg-copper"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>

            {/* Details & Controls */}
            <div className="flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[0.6rem] text-copper-light">
                  {String((index ?? 0) + 1).padStart(2, "0")} / {reels.length} · {reel.tag}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close reel"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light bg-espresso/60 hover:border-copper-light"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="mt-6">
                <h3 className="display-md text-on-dark">{reel.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-[1.75] text-on-dark/75">
                  {reel.subtitle}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink(
                      `Hello SN Interior Studio, I watched your "${reel.title}" reel and want to enquire for my home.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={btn({ size: "md" })}
                  >
                    <WhatsAppIcon />
                    Enquire on WhatsApp
                  </a>
                  <a
                    href={STUDIO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={btn({ variant: "outlineLight", size: "md" })}
                  >
                    <Instagram className="h-4 w-4" />
                    More on Instagram
                  </a>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-hairline-light pt-6">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous reel"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-light hover:border-copper-light"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next reel"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-light hover:border-copper-light"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <span className="ml-2 text-xs text-on-dark-muted">
                  Use arrow keys or buttons to browse reels
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
