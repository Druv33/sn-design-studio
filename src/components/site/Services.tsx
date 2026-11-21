import { ArrowUpRight } from "lucide-react";
import breakfast from "@/assets/projects/breakfast-bar-fluted-oak.jpg.asset.json";
import kitchen from "@/assets/projects/kitchen-beige-bronze-glass.jpg.asset.json";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";
import { ServiceIcons } from "./icons";
import { Reveal, SectionHeading } from "./ui";

const SERVICES: { icon: (typeof ServiceIcons)[keyof typeof ServiceIcons]; title: string; body: string; image?: string; className?: string; cta?: string }[] = [
  {
    icon: ServiceIcons.turnkey,
    title: "Full Home Turnkey Interiors",
    body: "One team from floor plan to final cushion — civil, carpentry, furniture, wallpaper, flooring, lighting and styling.",
    image: breakfast.url,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    icon: ServiceIcons.kitchen,
    title: "Modular Kitchens & Crockery Units",
    body: "Ergonomic L, U and parallel kitchens with BWP carcasses, soft-close hardware and profile lighting.",
    image: kitchen.url,
    className: "md:row-span-2",
  },
  {
    icon: ServiceIcons.living,
    title: "Luxury Living & Dining Spaces",
    body: "TV walls, fluted panelling, partitions, ceilings and furniture composed as one calm room.",
  },
  {
    icon: ServiceIcons.bedroom,
    title: "Bespoke Bedrooms & Wardrobes",
    body: "Upholstered headboards, mural walls, walk-ins and kids' rooms that grow with them.",
  },
  {
    icon: ServiceIcons.mandir,
    title: "Custom Mandir Units & Entrance Foyers",
    body: "Backlit pooja units, carved entrance doors and foyer panelling that set the tone of the home.",
  },
  {
    icon: ServiceIcons.planning,
    title: "3D Visualisation & Space Planning",
    body: "Furniture layouts and photorealistic 3D views, so you approve every corner before work begins.",
    className: "md:col-span-3 lg:col-span-1",
  },
  {
    icon: ServiceIcons.planning,
    title: "Commercial Design",
    body: "Create inspiring workspaces that enhance productivity and reflect your brand's identity.",
    cta: "Get Quote",
    className: "md:col-span-3 lg:col-span-2",
  },
  {
    icon: ServiceIcons.turnkey,
    title: "Turnkey Projects",
    body: "End-to-end design and execution solutions for a seamless, hassle-free experience.",
    cta: "Get Quote",
    className: "md:col-span-3 lg:col-span-2",
  },
];

export function Services() {
  return (
    <section id="services" className="fluted-dark relative bg-espresso py-24 text-on-dark md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            light
            eyebrow="Bespoke Services"
            title={
              <>
                Everything your home needs, <em className="text-copper-light">under one roof.</em>
              </>
            }
          />
          <Reveal className="max-w-sm text-[0.95rem] leading-[1.8] text-on-dark-muted lg:pb-3">
            Residential first — and the same rigour for offices, retail and restaurants across Ahmedabad and
            Gandhinagar.
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-3 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                key={s.title}
                delay={0.06 * i}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-[0.375rem] border border-hairline-light bg-espresso-soft p-7 transition-all duration-700 hover:border-copper/60 hover:shadow-copper",
                  s.className,
                )}
              >
                {s.image ? (
                  <>
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-45 transition-all duration-[1400ms] group-hover:scale-105 group-hover:opacity-60"
                    />
                    <div className="bg-caption-veil absolute inset-0" />
                  </>
                ) : null}
                <div className="relative flex items-start justify-between">
                  <Icon className="text-copper-light" />
                  <span className="font-display text-lg text-on-dark-muted">0{i + 1}</span>
                </div>
                <div className="relative mt-10">
                  <h3 className={cn("font-display leading-[1.1]", s.image ? "text-[2rem] md:text-[2.4rem]" : "text-[1.6rem]")}>
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.875rem] leading-[1.7] text-on-dark/70">{s.body}</p>
                  <a
                    href={whatsappLink(s.cta ? `Hello SN Design Studio, I want a quote for ${s.title}.` : `Hello SN Design Studio, I'm interested in ${s.title}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.6rem] text-copper-light transition-colors hover:text-on-dark"
                  >
                    {s.cta ?? "Enquire"} <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
