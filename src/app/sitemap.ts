import type { MetadataRoute } from "next";
import { pagePath, type LocalizedPage } from "@/data/language";
import { languageAlternates, metadataBase } from "@/data/metadata";
import { projects } from "@/data/projects";
import { isPreviewDeployment } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreviewDeployment) return [];

  const pages: LocalizedPage[] = ["home", "contact", ...projects.map(({ slug }) => ({ project: slug }))];
  const absolute = (path: string) => new URL(path, metadataBase).href;

  return pages.flatMap((page) => {
    const { en, fr, "x-default": fallback } = languageAlternates(page);
    const languages = { en: absolute(en), fr: absolute(fr), "x-default": absolute(fallback) };
    return (["en", "fr"] as const).map((language) => ({
      url: absolute(pagePath(language, page)),
      alternates: { languages },
    }));
  });
}
