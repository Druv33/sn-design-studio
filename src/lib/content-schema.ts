import { z } from "zod";

const safeUrl = z.string().refine((value) => {
  if (/^\/__l5e\/assets-v1\/[a-zA-Z0-9-]+\/[a-zA-Z0-9._-]+$/.test(value)) return true;
  if (/^\/media\/[a-zA-Z0-9_./-]+$/.test(value) && !value.includes("..")) return true;
  if (value.startsWith("storage://")) return /^storage:\/\/[a-zA-Z0-9_./-]+$/.test(value) && !value.includes("..");
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}, "Use an HTTPS image or link");
export const projectSchema = z.object({
  id: z.string().min(1), title: z.string().min(1),
  category: z.enum(["Living & Dining", "Modular Kitchens", "Bedrooms", "Mandir & Foyers", "Commercial"]),
  material: z.string(), image: safeUrl, alt: z.string().min(1),
  size: z.enum(["tall", "wide", "regular"]), story: z.string(),
  highlights: z.array(z.string()), palette: z.array(z.string()),
});
export const contentSchema = z.object({
  copy: z.record(z.string()), assets: z.record(safeUrl),
  studio: z.object({
    name: z.string(), googleName: z.string(), tagline: z.string(), since: z.number(),
    phoneDisplay: z.string(), phoneHref: z.string().regex(/^tel:\+?[0-9]+$/),
    whatsappNumber: z.string().regex(/^\d{8,15}$/), addressLines: z.array(z.string()),
    addressOneLine: z.string(), instagramUrl: safeUrl, instagramHandle: z.string(), reelsUrl: safeUrl,
    rating: z.number().min(0).max(5), reviewCount: z.string(), mapsUrl: safeUrl,
    directionsUrl: safeUrl, mapEmbedUrl: safeUrl,
    hours: z.array(z.object({day: z.string(), time: z.string()})), serviceAreas: z.array(z.string()),
  }),
  projects: z.array(projectSchema),
  hero: z.object({headings: z.array(z.string()).min(1), slides: z.array(z.object({src: safeUrl, word: z.string(), alt: z.string()})).min(1)}),
  services: z.array(z.object({icon: z.enum(["turnkey", "kitchen", "living", "bedroom", "mandir", "planning"]), title: z.string(), body: z.string(), image: safeUrl.optional(), className: z.string().optional(), cta: z.string().optional()})),
  about: z.object({promises: z.array(z.object({title: z.string(), body: z.string()}))}),
  testimonials: z.object({FEATURED: z.object({name: z.string(), date: z.string(), text: z.string()}), REVIEWS: z.array(z.object({name: z.string(), date: z.string(), text: z.string()}))}),
  process: z.array(z.object({title: z.string(), body: z.string(), meta: z.string()})),
  intro: z.object({facts: z.array(z.object({value: z.string(), label: z.string()}))}),
  navigation: z.array(z.object({id: z.string().regex(/^[a-z-]+$/), label: z.string()})),
});
export type SiteContent = z.infer<typeof contentSchema>;
export type ContentSnapshot = {content: SiteContent; version: number};

export function reorderItems<T>(items: T[], index: number, direction: number): T[] {
  const target = index + direction;
  if (index < 0 || target < 0 || index >= items.length || target >= items.length) return items;
  const next = [...items];
  const current = next[index], other = next[target];
  if (current === undefined || other === undefined) return items;
  next[index] = other; next[target] = current;
  return next;
}