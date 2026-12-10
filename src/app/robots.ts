import type { MetadataRoute } from "next";
import { metadataBase } from "@/data/metadata";
import { isPreviewDeployment } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(!isPreviewDeployment && { sitemap: new URL("/sitemap.xml", metadataBase).href }),
  };
}
