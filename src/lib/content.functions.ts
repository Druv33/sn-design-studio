import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { contentSchema, type ContentSnapshot } from "./content-schema";
import { DEFAULT_SITE_CONTENT } from "./default-site-content";

export const getSiteContent = createServerFn({method: "GET"}).handler(async (): Promise<ContentSnapshot> => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) {
    return { content: DEFAULT_SITE_CONTENT, version: 0 };
  }

  try {
    const client = createClient<Database>(url, key, {
      auth: {persistSession: false, autoRefreshToken: false},
      global: {fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, {...init, headers, cache: "no-store"});
      }},
    });
    const {data, error} = await client.from("site_content").select("content, version").eq("id", "website").single();
    if (error || !data) {
      console.warn("[getSiteContent] Falling back to static site content:", error?.message ?? "no row");
      return { content: DEFAULT_SITE_CONTENT, version: 0 };
    }
    const content = contentSchema.parse(data.content);
    const paths = new Set<string>();
    const collect = (value: unknown) => {
      if (typeof value === "string" && value.startsWith("storage://")) paths.add(value.slice(10));
      else if (Array.isArray(value)) value.forEach(collect);
      else if (value && typeof value === "object") Object.values(value).forEach(collect);
    };
    collect(content);
    const signed = new Map<string, string>();
    if (paths.size) {
      const {supabaseAdmin} = await import("@/integrations/supabase/client.server");
      const {data: images, error: imageError} = await supabaseAdmin.storage.from("site-images").createSignedUrls([...paths], 3600);
      if (imageError) throw new Error("Uploaded photos could not be loaded");
      for (const image of images ?? []) {
        if (image.path && image.signedUrl) {
          const browserOrigin = process.env['VITE_SUPABASE_URL'] ?? url;
          signed.set(`storage://${image.path}`, image.signedUrl.replace(url, browserOrigin));
        }
      }
    }
    const resolve = (value: unknown): unknown => {
      if (typeof value === "string") return signed.get(value) ?? value;
      if (Array.isArray(value)) return value.map(resolve);
      if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v)]));
      return value;
    };
    return {content: contentSchema.parse(resolve(content)), version: data.version};
  } catch (err) {
    console.warn("[getSiteContent] Supabase unavailable, serving static fallback content:", err);
    return { content: DEFAULT_SITE_CONTENT, version: 0 };
  }
});