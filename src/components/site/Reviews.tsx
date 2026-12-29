import { SiteText, useSiteContent } from "@/lib/site-content";
import { fetchApprovedReviews, type ClientReview } from "@/lib/reviews-api";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { btn, Eyebrow, Reveal, Stars } from "./ui";

/** Verbatim Google reviews + approved client website reviews of SN Interior Studio. */
function formatClientDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "Verified Client";
    return d.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  } catch {
    return "Verified Client";
  }
}

export function Reviews() {
  const content = useSiteContent();
  const { STUDIO, text: c, asset } = content;
  const FEATURED = content.testimonials.FEATURED;
  const REVIEWS = content.testimonials.REVIEWS;
  const [approvedReviews, setApprovedReviews] = useState<ClientReview[]>([]);

  useEffect(() => {
    let active = true;
    void fetchApprovedReviews().then((list) => {
      if (active) setApprovedReviews(list);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="reviews" className="bg-alabaster py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow><SiteText id="Reviews.1" /></Eyebrow>
            <p className="font-display mt-8 text-[7rem] leading-[0.8] text-espresso md:text-[9rem]">
              {STUDIO.rating}
            </p>
            <Stars className="mt-5 text-copper" />
            <p className="mt-4 text-[0.95rem] leading-relaxed text-slate">
              <SiteText id="Reviews.2" />
              {STUDIO.reviewCount}
              <SiteText id="Reviews.3" />
              {STUDIO.googleName}.
            </p>
            <a
              href={STUDIO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={`${btn({ variant: "outline" })} mt-8`}
            >
              <SiteText id="Reviews.4" />
              {STUDIO.reviewCount}
              <SiteText id="Reviews.5" />
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <figure className="grid overflow-hidden rounded-[0.5rem] bg-espresso text-on-dark md:grid-cols-[1fr_0.75fr]">
              <div className="flex flex-col justify-between p-8 md:p-12">
                <Quote className="h-8 w-8 text-copper-light" strokeWidth={1} />
                <blockquote className="font-display mt-6 text-[1.45rem] leading-[1.4] md:text-[1.75rem]">
                  “{FEATURED.text}”
                </blockquote>
                <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-hairline-light pt-6">
                  <span>
                    <span className="block text-sm font-semibold">{FEATURED.name}</span>
                    <span className="eyebrow mt-1 block text-[0.56rem] text-on-dark-muted">
                      <SiteText id="Reviews.6" />
                      {FEATURED.date}
                    </span>
                  </span>
                  <Stars className="text-copper-light" />
                </figcaption>
              </div>
              <img
                src={asset("Reviews.kids")}
                alt={c("Reviews.7")}
                loading="lazy"
                className="h-72 w-full object-cover md:h-full"
              />
            </figure>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {approvedReviews.map((r, i) => (
            <Reveal
              key={r.id}
              delay={0.05 * i}
              className="flex w-[80%] shrink-0 snap-start flex-col justify-between rounded-[0.375rem] border border-hairline bg-cream p-7 md:w-auto"
            >
              <div>
                <span className="inline-flex gap-0.5 text-copper" aria-label={`${r.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-3.5 w-3.5 ${
                        s <= r.rating ? "fill-current text-copper" : "fill-transparent text-espresso/20"
                      }`}
                    />
                  ))}
                </span>
                <p className="font-display mt-4 text-[1.3rem] leading-[1.35] text-espresso">
                  “{r.review_text}”
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="font-display flex h-10 w-10 items-center justify-center rounded-full bg-sand text-lg text-copper-deep">
                  {r.client_name.charAt(0).toUpperCase()}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-espresso">{r.client_name}</span>
                  <span className="eyebrow block text-[0.54rem] text-slate">
                    {r.location_or_project
                      ? `${r.location_or_project} · ${formatClientDate(r.created_at)}`
                      : formatClientDate(r.created_at)}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}

          {REVIEWS.map((r, i) => (
            <Reveal
              key={r.name}
              delay={0.05 * i}
              className="flex w-[80%] shrink-0 snap-start flex-col justify-between rounded-[0.375rem] border border-hairline bg-cream p-7 md:w-auto"
            >
              <div>
                <Stars className="text-copper" />
                <p className="font-display mt-4 text-[1.3rem] leading-[1.35] text-espresso">“{r.text}”</p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="font-display flex h-10 w-10 items-center justify-center rounded-full bg-sand text-lg text-copper-deep">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-espresso">{r.name}</span>
                  <span className="eyebrow block text-[0.54rem] text-slate">
                    <SiteText id="Reviews.8" />
                    {r.date}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
