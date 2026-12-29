import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { submitClientReview } from "@/lib/reviews-api";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Share Your Review — SN Interior Studio" },
      {
        name: "description",
        content: "Share your interior design experience with SN Interior Studio, Ahmedabad.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: ReviewSubmissionPage,
});

const RATING_LABELS: Record<number, string> = {
  1: "Needs improvement",
  2: "Fair experience",
  3: "Good experience",
  4: "Very satisfied",
  5: "Exceptional experience",
};

function ReviewSubmissionPage() {
  const [clientName, setClientName] = useState("");
  const [locationOrProject, setLocationOrProject] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewText, setReviewText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeStars = hoverRating ?? rating;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (clientName.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (rating < 1 || rating > 5) {
      setErrorMsg("Please choose a star rating.");
      return;
    }
    if (reviewText.trim().length < 5) {
      setErrorMsg("Please write a short review about your experience.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitClientReview({
        client_name: clientName.trim(),
        location_or_project: locationOrProject.trim() || undefined,
        rating,
        review_text: reviewText.trim(),
      });
      if (!res.ok) {
        const msg = res.error || "Could not submit your review. Please try again.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-alabaster text-espresso">
      {/* Minimal Luxury Header */}
      <header className="border-b border-hairline bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/media/brand/logo-mono.webp"
              alt={STUDIO.name}
              className="h-9 w-auto object-contain"
            />
            <span className="leading-tight">
              <span className="font-display block text-[1.15rem] text-espresso">{STUDIO.name}</span>
              <span className="eyebrow block text-[0.52rem] text-slate">Interiors · Ahmedabad</span>
            </span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-slate transition-colors hover:text-copper"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Visit Website
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-12 md:py-20">
        {submitted ? (
          <section className="rounded-[0.5rem] border border-hairline bg-cream p-8 text-center shadow-soft md:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-copper/15 text-copper">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
            </div>
            <p className="eyebrow mt-6 text-[0.6rem] text-copper">Feedback Received</p>
            <h1 className="font-display mt-3 text-3xl leading-tight text-espresso md:text-4xl">
              Thank you for sharing your feedback with SN Interior Studio!
            </h1>
            <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-slate">
              Your review has been submitted. We truly appreciate you taking a moment to share your
              experience with our team.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-espresso px-7 py-3.5 text-[0.8rem] font-semibold tracking-wide text-cream transition-colors hover:bg-copper"
              >
                Explore SN Interior Studio
              </a>
            </div>
          </section>
        ) : (
          <section className="rounded-[0.5rem] border border-hairline bg-cream p-7 shadow-soft md:p-12">
            <p className="eyebrow text-[0.6rem] text-copper">Client Feedback</p>
            <h1 className="font-display mt-3 text-[2.2rem] leading-[1.1] text-espresso md:text-[2.8rem]">
              Share your experience with <em className="text-copper">SN Interior Studio.</em>
            </h1>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-slate">
              Your honest words help homeowners across Ahmedabad and Gandhinagar understand how we
              design and deliver spaces.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Interactive 1–5 Star Rating */}
              <div>
                <span className="eyebrow block text-[0.58rem] text-slate">Your Rating *</span>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-2">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const filled = value <= activeStars;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        onMouseEnter={() => setHoverRating(value)}
                        onMouseLeave={() => setHoverRating(null)}
                        aria-label={`Rate ${value} out of 5 stars`}
                        className="rounded-md p-1 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-copper/50"
                      >
                        <Star
                          className={`h-8 w-8 transition-colors ${
                            filled ? "fill-copper text-copper" : "fill-transparent text-espresso/25"
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>
                    );
                  })}
                  <span className="w-full text-[0.82rem] font-medium text-espresso/80 sm:ml-2 sm:w-auto">
                    {RATING_LABELS[activeStars]}
                  </span>
                </div>
              </div>

              {/* Client Name */}
              <label className="block">
                <span className="eyebrow text-[0.58rem] text-slate">Your Name *</span>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Hardik Patel"
                  className="mt-1.5 h-12 w-full rounded-none border-0 border-b border-espresso/20 bg-transparent px-0 text-[0.95rem] text-espresso outline-none transition-colors placeholder:text-slate/50 focus:border-copper"
                />
              </label>

              {/* Project / Area (Optional) */}
              <label className="block">
                <span className="eyebrow text-[0.58rem] text-slate">
                  Project / Area <span className="normal-case tracking-normal text-slate/60">(optional)</span>
                </span>
                <input
                  type="text"
                  maxLength={120}
                  value={locationOrProject}
                  onChange={(e) => setLocationOrProject(e.target.value)}
                  placeholder="e.g., 3 BHK, Science City or Modular Kitchen, Sola"
                  className="mt-1.5 h-12 w-full rounded-none border-0 border-b border-espresso/20 bg-transparent px-0 text-[0.95rem] text-espresso outline-none transition-colors placeholder:text-slate/50 focus:border-copper"
                />
              </label>

              {/* Review Message */}
              <label className="block">
                <span className="eyebrow text-[0.58rem] text-slate">Your Review *</span>
                <textarea
                  required
                  rows={4}
                  maxLength={1500}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Tell us about the design process, finishing quality, or what you loved most about your space…"
                  className="mt-2 w-full rounded-[0.375rem] border border-espresso/20 bg-alabaster/60 p-3.5 text-[0.95rem] leading-relaxed text-espresso outline-none transition-colors placeholder:text-slate/50 focus:border-copper"
                />
              </label>

              {errorMsg ? (
                <p className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-[0.82rem] text-destructive">
                  {errorMsg}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-espresso px-8 text-[0.82rem] font-semibold tracking-wide text-cream transition-colors hover:bg-copper disabled:opacity-60"
              >
                {submitting ? "Submitting…" : "Submit Review"}
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
