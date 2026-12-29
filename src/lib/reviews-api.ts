export type ReviewStatus = "pending" | "approved" | "rejected";

export interface ClientReview {
  id: string;
  client_name: string;
  location_or_project: string | null;
  rating: number;
  review_text: string;
  status: ReviewStatus;
  created_at: string;
}

export interface PublicReviewsResponse {
  reviews: ClientReview[];
  configured?: boolean;
}

export interface AdminReviewsResponse {
  authenticated: boolean;
  configured: boolean;
  reviews: ClientReview[];
  counts: {
    pending: number;
    approved: number;
    rejected: number;
  };
}

export async function fetchApprovedReviews(): Promise<ClientReview[]> {
  try {
    const res = await fetch("/api/reviews", { method: "GET" });
    if (!res.ok) return [];
    const data = (await res.json()) as PublicReviewsResponse;
    return Array.isArray(data.reviews) ? data.reviews : [];
  } catch {
    return [];
  }
}

export async function submitClientReview(payload: {
  client_name: string;
  location_or_project?: string;
  rating: number;
  review_text: string;
}): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch("/api/reviews", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    return { ok: false, error: data.error || "Could not submit your review. Please try again." };
  }
  return { ok: true };
}

export async function adminLogin(password: string): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch("/api/admin/reviews/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    return { ok: false, error: data.error || "Invalid admin password." };
  }
  return { ok: true };
}

export async function adminLogout(): Promise<void> {
  await fetch("/api/admin/reviews/logout", { method: "POST" }).catch(() => {});
}

export async function fetchAdminReviews(): Promise<AdminReviewsResponse> {
  const res = await fetch("/api/admin/reviews", { method: "GET" });
  if (res.status === 401) {
    return {
      authenticated: false,
      configured: true,
      reviews: [],
      counts: { pending: 0, approved: 0, rejected: 0 },
    };
  }
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || "Failed to load reviews.");
  }
  return (await res.json()) as AdminReviewsResponse;
}

export async function updateReviewStatus(
  id: string,
  status: ReviewStatus,
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch(`/api/admin/reviews/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    return { ok: false, error: data.error || "Failed to update review." };
  }
  return { ok: true };
}

export async function deleteReview(id: string): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch(`/api/admin/reviews/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    return { ok: false, error: data.error || "Failed to delete review." };
  }
  return { ok: true };
}
