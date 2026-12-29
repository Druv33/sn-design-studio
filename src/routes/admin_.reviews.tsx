import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  LogOut,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { REVIEW_QR_MATRIX, REVIEW_URL } from "@/lib/review-qr";
import {
  adminLogin,
  adminLogout,
  deleteReview,
  fetchAdminReviews,
  updateReviewStatus,
  type ClientReview,
  type ReviewStatus,
} from "@/lib/reviews-api";
import { STUDIO } from "@/lib/site";

export const Route = createFileRoute("/admin_/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews Moderation — SN Interior Studio Admin" },
      { name: "description", content: "Private review moderation and QR code panel for SN Interior Studio." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminReviewsPage,
});

function formatReviewDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return iso;
  }
}

function downloadQrPng() {
  const N = REVIEW_QR_MATRIX.length;
  const quiet = 4;
  const scale = 24; // 37 * 24 = 888px QR
  const qrSize = (N + quiet * 2) * scale;
  const padX = 68;
  const padTop = 76;
  const padBottom = 130;
  const width = qrSize + padX * 2;
  const height = qrSize + padTop + padBottom;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Clean crisp white card background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  // Subtle top brand caption
  ctx.fillStyle = "#1C1714";
  ctx.font = "600 30px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("SN INTERIOR STUDIO", width / 2, 54);

  // Draw crisp QR modules
  ctx.fillStyle = "#1C1714";
  for (let r = 0; r < N; r++) {
    const row = REVIEW_QR_MATRIX[r] ?? "";
    for (let c = 0; c < N; c++) {
      if (row[c] === "1") {
        ctx.fillRect(
          padX + (c + quiet) * scale,
          padTop + (r + quiet) * scale,
          scale,
          scale,
        );
      }
    }
  }

  // Bottom callout text
  ctx.fillStyle = "#B36A3E";
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("SCAN TO SHARE YOUR REVIEW", width / 2, padTop + qrSize + 44);
  ctx.fillStyle = "#5C544E";
  ctx.font = "400 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(REVIEW_URL, width / 2, padTop + qrSize + 84);

  const link = document.createElement("a");
  link.download = "sn-interior-studio-review-qr.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function ReviewQrSvg() {
  const N = REVIEW_QR_MATRIX.length;
  const quiet = 3;
  const total = N + quiet * 2;
  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      className="h-48 w-48 rounded-lg border border-hairline bg-white p-2 shadow-sm"
      role="img"
      aria-label={`QR code for ${REVIEW_URL}`}
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {REVIEW_QR_MATRIX.map((row, r) =>
        row.split("").map((cell, c) =>
          cell === "1" ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width={1}
              height={1}
              fill="#1C1714"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

function AdminReviewsPage() {
  const [authState, setAuthState] = useState<"loading" | "login" | "ready">("loading");
  const [password, setPassword] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [dbConfigured, setDbConfigured] = useState(true);
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [counts, setCounts] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [activeTab, setActiveTab] = useState<ReviewStatus>("pending");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadReviews = useCallback(async (silent = false) => {
    if (!silent) setRefreshing(true);
    try {
      const data = await fetchAdminReviews();
      if (!data.authenticated) {
        setAuthState("login");
        return;
      }
      setDbConfigured(data.configured);
      setReviews(data.reviews);
      setCounts(data.counts);
      setAuthState("ready");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load reviews.");
      setAuthState("login");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadReviews(true);
  }, [loadReviews]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginBusy(true);
    try {
      const res = await adminLogin(password);
      if (!res.ok) {
        toast.error(res.error || "Invalid password");
        return;
      }
      setPassword("");
      await loadReviews(true);
      toast.success("Signed in to Reviews Admin");
    } finally {
      setLoginBusy(false);
    }
  }

  async function handleLogout() {
    await adminLogout();
    setReviews([]);
    setAuthState("login");
  }

  async function handleStatusChange(id: string, nextStatus: ReviewStatus) {
    setBusyId(id);
    try {
      const res = await updateReviewStatus(id, nextStatus);
      if (!res.ok) {
        toast.error(res.error || "Update failed");
        return;
      }
      toast.success(
        nextStatus === "approved"
          ? "Review approved — now live on website!"
          : nextStatus === "rejected"
            ? "Review moved to Rejected"
            : "Review moved to Pending",
      );
      await loadReviews(true);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Permanently delete this review?")) return;
    setBusyId(id);
    try {
      const res = await deleteReview(id);
      if (!res.ok) {
        toast.error(res.error || "Delete failed");
        return;
      }
      toast.success("Review deleted");
      await loadReviews(true);
    } finally {
      setBusyId(null);
    }
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(REVIEW_URL);
      setCopied(true);
      toast.success("Review link copied!");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link.");
    }
  }

  if (authState === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-alabaster text-espresso">
        <p className="text-sm text-slate">Loading Reviews Admin…</p>
      </main>
    );
  }

  if (authState === "login") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-alabaster px-5 text-espresso">
        <div className="w-full max-w-sm rounded-[0.5rem] border border-hairline bg-cream p-8 shadow-soft">
          <div className="flex items-center gap-3">
            <img src="/media/brand/logo-mono.webp" alt={STUDIO.name} className="h-9 w-auto" />
            <div>
              <h1 className="font-display text-2xl leading-tight">{STUDIO.name}</h1>
              <p className="eyebrow text-[0.54rem] text-slate">Reviews Moderation</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block">
              <span className="eyebrow text-[0.58rem] text-slate">Admin Password</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="mt-2 h-12 w-full rounded-md border border-espresso/20 bg-alabaster px-3.5 text-sm outline-none focus:border-copper"
              />
            </label>
            <button
              type="submit"
              disabled={loginBusy}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-cream transition-colors hover:bg-copper disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" />
              {loginBusy ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const filtered = reviews.filter((r) => r.status === activeTab);

  return (
    <div className="min-h-screen bg-alabaster text-espresso">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-hairline bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <img src="/media/brand/logo-mono.webp" alt={STUDIO.name} className="h-8 w-auto" />
            <div>
              <h1 className="font-display text-xl leading-none">{STUDIO.name}</h1>
              <p className="eyebrow mt-0.5 text-[0.52rem] text-copper">Reviews Moderation</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadReviews(false)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-alabaster px-3.5 py-2 text-xs font-medium text-espresso transition-colors hover:border-copper"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <a
              href="/review"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-alabaster px-3.5 py-2 text-xs font-medium text-espresso transition-colors hover:border-copper"
            >
              Review Form
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-alabaster px-3.5 py-2 text-xs font-medium text-espresso transition-colors hover:border-copper"
            >
              Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3.5 py-2 text-xs font-medium text-cream transition-colors hover:bg-copper"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-12">
        {/* Left: Reviews Moderation */}
        <section className="lg:col-span-8">
          {!dbConfigured ? (
            <div className="mb-6 rounded-[0.5rem] border border-amber-500/40 bg-amber-50 p-4 text-sm text-amber-950">
              <strong>Cloudflare D1 binding missing:</strong> Bind your D1 database as{" "}
              <code className="rounded bg-amber-200/70 px-1.5 py-0.5 font-mono text-xs">DB</code> in
              Cloudflare Worker Settings → Bindings to start storing reviews.
            </div>
          ) : null}

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-hairline pb-4">
            {(
              [
                { key: "pending", label: "Pending", count: counts.pending },
                { key: "approved", label: "Approved", count: counts.approved },
                { key: "rejected", label: "Rejected", count: counts.rejected },
              ] as const
            ).map((t) => {
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-espresso text-cream"
                      : "border border-hairline bg-cream text-espresso hover:border-copper"
                  }`}
                >
                  {t.label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.7rem] ${
                      active
                        ? "bg-copper text-cream"
                        : t.key === "pending" && t.count > 0
                          ? "bg-copper/15 text-copper"
                          : "bg-alabaster text-slate"
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Review Cards */}
          <div className="mt-6 space-y-4">
            {filtered.length === 0 ? (
              <div className="rounded-[0.5rem] border border-hairline bg-cream p-10 text-center">
                <p className="font-display text-2xl text-espresso">No {activeTab} reviews yet</p>
                <p className="mt-2 text-sm text-slate">
                  {activeTab === "pending"
                    ? "New client reviews submitted via your QR code will appear here for approval."
                    : activeTab === "approved"
                      ? "Approved reviews appear automatically on the SN Interior Studio homepage."
                      : "Rejected reviews stay hidden from the public website."}
                </p>
              </div>
            ) : (
              filtered.map((rev) => {
                const isBusy = busyId === rev.id;
                return (
                  <article
                    key={rev.id}
                    className="rounded-[0.5rem] border border-hairline bg-cream p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="text-base font-semibold text-espresso">{rev.client_name}</h2>
                        <p className="mt-0.5 text-xs text-slate">
                          {rev.location_or_project ? `${rev.location_or_project} · ` : ""}
                          {formatReviewDate(rev.created_at)}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-4 w-4 ${
                              s <= rev.rating
                                ? "fill-copper text-copper"
                                : "fill-transparent text-espresso/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 text-[0.94rem] leading-relaxed text-espresso/90">
                      “{rev.review_text}”
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-hairline pt-4">
                      {rev.status !== "approved" ? (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleStatusChange(rev.id, "approved")}
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Approve
                        </button>
                      ) : null}
                      {rev.status !== "rejected" ? (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleStatusChange(rev.id, "rejected")}
                          className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-alabaster px-4 py-1.5 text-xs font-semibold text-espresso transition-colors hover:border-amber-600 hover:text-amber-700 disabled:opacity-50"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      ) : null}
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDelete(rev.id)}
                        className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>

        {/* Right: Social Media Review QR Card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-[0.5rem] border border-hairline bg-cream p-6 shadow-soft">
            <div className="flex items-center gap-2 text-copper">
              <QrCode className="h-4 w-4" />
              <span className="eyebrow text-[0.58rem]">Social Media Review QR</span>
            </div>
            <h2 className="font-display mt-2 text-2xl text-espresso">Share on Instagram & Print</h2>
            <p className="mt-2 text-xs leading-relaxed text-slate">
              Use this QR code on Instagram posts, stories, or studio standees instead of a Google
              Maps QR. Every scan opens your private review form directly.
            </p>

            <div className="mt-5 flex justify-center">
              <ReviewQrSvg />
            </div>

            <div className="mt-4 rounded-md border border-hairline bg-alabaster px-3 py-2 text-center font-mono text-[0.72rem] text-espresso break-all">
              {REVIEW_URL}
            </div>

            <div className="mt-5 grid gap-2.5">
              <button
                type="button"
                onClick={downloadQrPng}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 text-xs font-semibold text-cream transition-colors hover:bg-copper"
              >
                <Download className="h-4 w-4" />
                Download PNG
              </button>
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-hairline bg-alabaster px-5 text-xs font-semibold text-espresso transition-colors hover:border-copper"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
