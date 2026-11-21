import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { Estimator } from "@/components/site/Estimator";
import { Footer, WhatsAppFab } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Nav } from "@/components/site/Nav";
import { Portfolio } from "@/components/site/Portfolio";
import { Preloader } from "@/components/site/Preloader";
import { Process } from "@/components/site/Process";
import { Reviews } from "@/components/site/Reviews";
import { Services } from "@/components/site/Services";
import { Studio } from "@/components/site/Studio";
import { STUDIO } from "@/lib/site";

const TITLE = "SN Design Studio — Luxury Interior Designer in Science City, Ahmedabad";
const DESCRIPTION =
  "SN Design Studio (SN Interior Studio) — 4.7★ rated residential & turnkey interior designers at Science City, Sola, Ahmedabad. Modular kitchens, bedrooms, mandir units & full-home interiors. Free consultation.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InteriorDesigner",
  name: "SN Design Studio",
  alternateName: STUDIO.googleName,
  telephone: "+91-8980462685",
  foundingDate: String(STUDIO.since),
  address: {
    "@type": "PostalAddress",
    streetAddress: "719, Isquare Corporate Park, Science City Road, Sola",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380060",
    addressCountry: "IN",
  },
  areaServed: ["Ahmedabad", "Gandhinagar"],
  hasMap: STUDIO.mapsUrl,
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "38" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "18:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "10:30", closes: "18:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:30", closes: "17:00" },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Portfolio />
        <Estimator />
        <Services />
        <Process />
        <Studio />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
