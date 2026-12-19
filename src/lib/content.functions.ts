import { createServerFn } from "@tanstack/react-start";
import type { ContentSnapshot } from "./content-schema";
import { DEFAULT_SITE_CONTENT } from "./default-site-content";

export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<ContentSnapshot> => {
    return { content: DEFAULT_SITE_CONTENT, version: 1 };
  },
);
