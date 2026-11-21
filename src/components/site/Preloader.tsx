import logoFull from "@/assets/brand/logo-full.webp.asset.json";

/** Pure-CSS brand reveal: fades itself out even before JavaScript loads. */
export function Preloader() {
  return (
    <div
      aria-hidden
      className="animate-preloader pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-alabaster"
    >
      <img src={logoFull.url} alt="" className="animate-preloader-logo h-28 w-auto md:h-36" />
    </div>
  );
}
