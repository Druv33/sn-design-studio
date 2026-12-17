import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { SiteContent } from "./content-schema";
import { STUDIO as DEFAULT_STUDIO } from "./site";

const replaceRatingText = (value: string) => value.replace(/\b4\.7\b/g, "4.8");

export function normalizeSiteContent(content: SiteContent): SiteContent {
  const rating = content.studio.rating === 4.7 ? DEFAULT_STUDIO.rating : content.studio.rating;
  return {
    ...content,
    studio: {
      ...content.studio,
      rating,
    },
    copy: Object.fromEntries(
      Object.entries(content.copy).map(([k, v]) => [k, replaceRatingText(v)]),
    ),
    intro: {
      ...content.intro,
      facts: content.intro.facts.map((f) => ({
        ...f,
        value: replaceRatingText(f.value),
        label: replaceRatingText(f.label),
      })),
    },
    about: {
      ...content.about,
      promises: content.about.promises.map((p) => ({
        ...p,
        title: replaceRatingText(p.title),
        body: replaceRatingText(p.body),
      })),
    },
    services: content.services.map((s) => ({
      ...s,
      title: replaceRatingText(s.title),
      body: replaceRatingText(s.body),
    })),
    process: content.process.map((step) => ({
      ...step,
      title: replaceRatingText(step.title),
      body: replaceRatingText(step.body),
      meta: replaceRatingText(step.meta),
    })),
  };
}

const ContentContext = createContext<SiteContent | null>(null);
export function SiteContentProvider({content, children}: {content: SiteContent; children: ReactNode}) {
  const normalized = useMemo(() => normalizeSiteContent(content), [content]);
  return <ContentContext.Provider value={normalized}>{children}</ContentContext.Provider>;
}
export function useSiteContent() {
  const content = useContext(ContentContext);
  if (!content) throw new Error("Website content is unavailable");
  return {
    ...content,
    STUDIO: { ...content.studio, linkedinUrl: DEFAULT_STUDIO.linkedinUrl },
    NAV_LINKS: content.navigation,
    text: (id: string) => content.copy[id] ?? "",
    asset: (id: string) => content.assets[id] ?? "",
    whatsappLink: (message: string) => `https://wa.me/${content.studio.whatsappNumber}?text=${encodeURIComponent(message)}`,
  };
}
export function SiteText({id}: {id: string}) { return useSiteContent().text(id); }