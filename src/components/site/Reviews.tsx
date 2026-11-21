import { ArrowUpRight, Quote } from "lucide-react";
import kids from "@/assets/projects/kids-room-safari-wardrobe-study.jpg.asset.json";
import { STUDIO } from "@/lib/site";
import { btn, Eyebrow, Reveal, Stars } from "./ui";

/** Verbatim Google reviews of SN Interior Studio. */
const FEATURED = {
  name: "Hardik Patel",
  date: "October 2026",
  text: "Superb work by SN Interior! They did the complete A-to-Z interior work for our home, including furniture, wallpaper, and flooring. Everything was executed with great finishing. My family is in love with the new design, especially the kids' room which looks fantastic. Thank you for making our sweet home so beautiful! Highly recommend!",
};

const REVIEWS = [
  {
    name: "Binny Mehta",
    date: "April 2026",
    text: "SN interior studio delivered a good design experience with attention to detail. The team understood our requirements and transformed the space into beautiful house. Satisfied with the outcome.",
  },
  { name: "Sangeeta", date: "April 2026", text: "Great work in interior designer intelligent team and person." },
  { name: "Sunil Tarad", date: "February 2026", text: "Beautiful work and quality service." },
  { name: "Subhag Singh Dechu", date: "March 2026", text: "Superb quality work." },
  { name: "Monika Nathvani", date: "August 2025", text: "Excellent work." },
  { name: "Bhupesh Siyag", date: "April 2026", text: "Great work." },
];

export function Reviews() {
  return (
    <section id="reviews" className="bg-alabaster py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Client Stories</Eyebrow>
            <p className="font-display mt-8 text-[7rem] leading-[0.8] text-espresso md:text-[9rem]">
              {STUDIO.rating}
            </p>
            <Stars className="mt-5 text-copper" />
            <p className="mt-4 text-[0.95rem] leading-relaxed text-slate">
              Average from {STUDIO.reviewCount} verified Google reviews of {STUDIO.googleName}.
            </p>
            <a
              href={STUDIO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={`${btn({ variant: "outline" })} mt-8`}
            >
              Read All {STUDIO.reviewCount} Reviews on Google <ArrowUpRight className="h-4 w-4" />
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
                      Full home · Google review · {FEATURED.date}
                    </span>
                  </span>
                  <Stars className="text-copper-light" />
                </figcaption>
              </div>
              <img
                src={kids.url}
                alt="The kids' room praised in the review — safari-print arched wardrobe and study desk"
                loading="lazy"
                className="h-72 w-full object-cover md:h-full"
              />
            </figure>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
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
                  <span className="eyebrow block text-[0.54rem] text-slate">Google · {r.date}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
