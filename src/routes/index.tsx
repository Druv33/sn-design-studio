import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { Estimator } from "@/components/site/Estimator";
import { Footer, WhatsAppFab } from "@/components/site/Footer";
import { HappyClients } from "@/components/site/HappyClients";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Nav } from "@/components/site/Nav";
import { Portfolio } from "@/components/site/Portfolio";
import { Preloader } from "@/components/site/Preloader";
import { Process } from "@/components/site/Process";
import { ReelsShowcase } from "@/components/site/ReelsShowcase";
import { Reviews } from "@/components/site/Reviews";
import { Services } from "@/components/site/Services";
import { Studio } from "@/components/site/Studio";
import { STUDIO } from "@/lib/site";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { getSiteContent } from "@/lib/content.functions";
import { SiteContentProvider } from "@/lib/site-content";

const TITLE = "SN Interior Studio — Luxury Home Interior Designer in Ahmedabad & Gandhinagar";
const DESCRIPTION =
  "SN Interior Studio is a trusted Interior Designer in Ahmedabad, Interior Designer in Science City & Interior Designer in Gandhinagar. Luxury Home Interior Designer in Ahmedabad for turnkey homes, modular kitchens and bespoke spaces. Book a free consultation.";

const contentOptions = queryOptions({queryKey: ["website-content"], queryFn: () => getSiteContent(), staleTime: 0});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "SN Interior Studio",
  url: "https://sninteriorstudio.com/",
  alternateName: STUDIO.googleName,
  telephone: "+91 89804 62685",
  email: "sninteriorstudio196@gmail.com",
  description: DESCRIPTION,
  knowsAbout: ["Interior Designer in Ahmedabad", "Interior Designer in Gandhinagar", "Interior Designer in Science City", "Luxury Home Interior Designer in Ahmedabad", "Turnkey Home Interiors", "Modular Kitchens"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "719, Isquare Corporate Park, Science City Road, Sola",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380060",
    addressCountry: "IN",
  },
  areaServed: [
    "Ahmedabad",
    "Science City",
    "Gandhinagar",
    "Sola",
    "Thaltej",
    "Bodakdev",
    "Bopal",
    "Prahlad Nagar",
  ],
  hasMap: STUDIO.mapsUrl,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "18:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "10:30", closes: "18:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:30", closes: "17:00" },
  ],
};

export const Route = createFileRoute("/")({
  loader: ({context}) => context.queryClient.ensureQueryData(contentOptions),
  head: ({loaderData}) => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "Interior Designer in Ahmedabad, Interior Designer in Gandhinagar, Interior Designer in Science City, Luxury Home Interior Designer in Ahmedabad, Turnkey Interior Designer Ahmedabad, SN Interior Studio, SN Design Studio" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "google-site-verification", content: "pJJBpldHH3wVZLYOuW3qnQJ_gEjCPnGF6tH1OmMctKI" },
      { property: "og:url", content: "https://sninteriorstudio.com/" },
      ...(loaderData?.content.hero.slides[0]?.src.startsWith("https://") ? [
        {property: "og:image", content: loaderData.content.hero.slides[0].src},
        {name: "twitter:image", content: loaderData.content.hero.slides[0].src},
      ] : []),
    ],
    links: [{rel: "canonical", href: "https://sninteriorstudio.com/"}],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      ...jsonLd,
      alternateName: loaderData?.content.studio.name ?? STUDIO.name,
      telephone: loaderData?.content.studio.phoneDisplay ?? STUDIO.phoneDisplay,
      address: {...jsonLd.address, streetAddress: loaderData?.content.studio.addressOneLine ?? STUDIO.addressOneLine},
      hasMap: loaderData?.content.studio.mapsUrl ?? STUDIO.mapsUrl,
      sameAs: [
        loaderData?.content.studio.instagramUrl ?? STUDIO.instagramUrl,
        STUDIO.linkedinUrl,
      ],
    }) }],
  }),
  component: Index,
});

function Index() {
  const {data} = useSuspenseQuery(contentOptions);
  return (
    <SiteContentProvider content={data.content}>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Portfolio />
        <ReelsShowcase />
        <Estimator />
        <Services />
        <Process />
        <Studio />
        <HappyClients />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </SiteContentProvider>
  );
}
