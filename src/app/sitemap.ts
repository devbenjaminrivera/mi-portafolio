import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

/** Al crear una página nueva, agregarla aquí */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }];
}
