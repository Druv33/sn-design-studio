import { createServerFn } from "@tanstack/react-start";
import type { ContentSnapshot } from "./content-schema";
import { DEFAULT_SITE_CONTENT } from "./default-site-content";

/**
 * Always serve the self-hosted, Cloudflare-bundled site content (real SN copper logos,
 * founder portrait, 59 curated projects, 6 walkthrough reels, and 6 team/handover photos)
 * so legacy Lovable Supabase rows with dead /__l5e/assets-v1/ URLs can never override the live site.
 */
export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<ContentSnapshot> => {
    return { content: DEFAULT_SITE_CONTENT, version: 1 };
  },
);