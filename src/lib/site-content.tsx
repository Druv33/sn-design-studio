import { createContext, useContext, type ReactNode } from "react";
import type { SiteContent } from "./content-schema";
import { STUDIO as DEFAULT_STUDIO } from "./site";

const ContentContext = createContext<SiteContent | null>(null);
export function SiteContentProvider({content, children}: {content: SiteContent; children: ReactNode}) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}
export function useSiteContent() {
  const content = useContext(ContentContext);
  if (!content) throw new Error("Website content is unavailable");
  const rating = content.studio.rating === 4.7 ? DEFAULT_STUDIO.rating : content.studio.rating;
  return {
    ...content,
    STUDIO: { ...content.studio, rating, linkedinUrl: DEFAULT_STUDIO.linkedinUrl },
    NAV_LINKS: content.navigation,
    text: (id: string) => content.copy[id] ?? "",
    asset: (id: string) => content.assets[id] ?? "",
    whatsappLink: (message: string) => `https://wa.me/${content.studio.whatsappNumber}?text=${encodeURIComponent(message)}`,
  };
}
export function SiteText({id}: {id: string}) { return useSiteContent().text(id); }