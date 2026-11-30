import { SiteText, useSiteContent } from "@/lib/site-content";


/** Pure-CSS brand reveal: fades itself out even before JavaScript loads. */
export function Preloader() {
  const content = useSiteContent();
  const { STUDIO, NAV_LINKS, whatsappLink, text: c, asset } = content;
  return (
    <div
      aria-hidden
      className="animate-preloader pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-alabaster"
    >
      <img src={asset("Preloader.logoFull")} alt="" className="animate-preloader-logo h-28 w-auto md:h-36" />
    </div>
  );
}
