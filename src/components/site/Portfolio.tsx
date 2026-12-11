import { SiteText, useSiteContent } from "@/lib/site-content";
import { CLIENT_GALLERY_PROJECTS } from "@/lib/client-media";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { CATEGORIES, type Project } from "@/lib/projects";

import { btn, EASE, SectionHeading, WhatsAppIcon } from "./ui";

type Filter = (typeof CATEGORIES)[number];
const INITIAL_ALL = 12;

const sizeClass: Record<Project["size"], string> = {
  tall: "row-span-2",
  wide: "col-span-2 row-span-2",
  regular: "row-span-1",
};

export function Portfolio() {
  const content = useSiteContent();
  const { text: c } = content;
  const PROJECTS = useMemo(() => {
    const existingIds = new Set(content.projects.map((p) => p.id));
    const fresh = CLIENT_GALLERY_PROJECTS.filter((p) => !existingIds.has(p.id));
    return [...fresh, ...content.projects];
  }, [content.projects]);

  const [filter, setFilter] = useState<Filter>("All Projects");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const list = useMemo(
    () => (filter === "All Projects" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter, PROJECTS],
  );
  const visible = filter === "All Projects" && !expanded ? list.slice(0, INITIAL_ALL) : list;

  return (
    <section id="portfolio" className="bg-alabaster pb-24 md:pb-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow={c("Portfolio.1")}
            title={
              <><SiteText id="Portfolio.2" /><em className="text-copper-deep"><SiteText id="Portfolio.3" /></em><SiteText id="Portfolio.4" /></>
            }
            intro={c("Portfolio.5")}
          />
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  setExpanded(false);
                }}
                className={cn(
                  "relative h-10 shrink-0 rounded-full border px-5 text-[0.75rem] font-medium tracking-[0.04em] transition-colors duration-500",
                  filter === cat
                    ? "border-espresso text-cream"
                    : "border-hairline text-espresso/75 hover:border-copper hover:text-copper-deep",
                )}
              >
                {filter === cat ? (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-espresso"
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                ) : null}
                <span className="relative">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <LayoutGroup>
          <motion.div
            layout
            className="mt-12 grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:mt-16 md:gap-5 lg:grid-cols-4 lg:auto-rows-[230px]"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <motion.button
                  layout
                  key={p.id}
                  type="button"
                  onClick={() => setActive(PROJECTS.indexOf(p))}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className={cn(
                    "group relative overflow-hidden rounded-[0.375rem] bg-sand text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
                    sizeClass[p.size],
                  )}
                  aria-label={`Open ${p.title}`}
                >
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div className="bg-caption-veil absolute inset-0 opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 md:p-5">
                    <p className="eyebrow hidden text-[0.56rem] text-copper-light md:block">{p.category}</p>
                    <p className="font-display mt-1 text-[1.05rem] leading-tight text-on-dark md:text-[1.4rem]">
                      {p.title}
                    </p>
                    <p className="mt-1.5 hidden max-h-0 overflow-hidden text-[0.75rem] text-on-dark/75 opacity-0 transition-all duration-700 group-hover:max-h-10 group-hover:opacity-100 md:block">
                      {p.material}
                    </p>
                  </div>
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-cream/90 text-espresso opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filter === "All Projects" && !expanded ? (
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={() => setExpanded(true)} className={btn({ variant: "outline" })}><SiteText id="Portfolio.6" />{PROJECTS.length}<SiteText id="Portfolio.7" /></button>
          </div>
        ) : null}
      </div>

      <Lightbox index={active} projects={PROJECTS} onClose={() => setActive(null)} onNavigate={setActive} />
    </section>
  );
}

function Lightbox({
  index,
  projects,
  onClose,
  onNavigate,
}: {
  index: number | null;
  projects: Project[];
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const content = useSiteContent();
  const { whatsappLink } = content;
  const project = index === null ? undefined : projects[index];
  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onNavigate((index + dir + projects.length) % projects.length);
    },
    [index, onNavigate, projects.length],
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

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[80] overflow-y-auto bg-espresso text-on-dark"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 md:px-10">
            <p className="eyebrow text-[0.6rem] text-on-dark-muted">
              {String((index ?? 0) + 1).padStart(2, "0")} / {projects.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-light bg-espresso/60 hover:border-copper-light"
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          <div className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-12 md:px-10 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={project.id}
                  src={project.image}
                  alt={project.alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="mx-auto block max-h-[62svh] w-auto max-w-full rounded-[0.375rem] object-contain lg:max-h-[80svh]"
                />
              </AnimatePresence>
              <div className="mt-4 flex justify-center gap-3 lg:absolute lg:inset-x-0 lg:-bottom-16">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous project"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-light hover:border-copper-light"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next project"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-light hover:border-copper-light"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
            </div>

            <motion.div
              key={`${project.id}-text`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            >
              <p className="eyebrow text-copper-light">{project.category}</p>
              <h3 className="display-md mt-4 text-on-dark">{project.title}</h3>
              <p className="mt-2 text-sm text-on-dark-muted">{project.material}</p>
              <p className="mt-6 text-[0.95rem] leading-[1.8] text-on-dark/80">{project.story}</p>

              <p className="eyebrow mt-8 text-[0.6rem] text-on-dark-muted"><SiteText id="Portfolio.8" /></p>
              <ul className="mt-3 divide-y divide-hairline-light border-y border-hairline-light">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 py-3 text-[0.875rem] text-on-dark/85">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper-light" />
                    {h}
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-8 text-[0.6rem] text-on-dark-muted"><SiteText id="Portfolio.9" /></p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.palette.map((m) => (
                  <span key={m} className="rounded-full border border-hairline-light px-3.5 py-1.5 text-[0.72rem] text-on-dark/85">
                    {m}
                  </span>
                ))}
              </div>

              <a
                href={whatsappLink(
                  `Hello SN Design Studio, I loved your "${project.title}" (${project.category}). I'd like a similar design for my home.`,
                )}
                target="_blank"
                rel="noreferrer"
                className={cn(btn({ size: "lg" }), "mt-10 w-full sm:w-auto")}
              >
                <WhatsAppIcon /><SiteText id="Portfolio.10" /></a>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
