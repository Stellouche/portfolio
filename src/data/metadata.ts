import type { Metadata } from "next";
import { pagePath, type Language, type LocalizedPage } from "./language";
import { portfolio } from "./portfolio";
import { isPreviewDeployment, portfolioName, publicPortfolioOrigin } from "./site";

function productionOrigin() {
  const configured = process.env.SITE_URL?.trim();
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const value = configured || (vercelDomain ? `https://${vercelDomain}` : publicPortfolioOrigin);

  const url = URL.parse(value);
  if (!url || !["https:", "http:"].includes(url.protocol) || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be an absolute HTTP(S) origin without a path, credentials, query or fragment.");
  }

  return new URL(url.origin);
}

export const metadataBase = productionOrigin();

export const siteMetadata: Metadata = {
  metadataBase,
  applicationName: portfolio.title,
  ...(isPreviewDeployment && { robots: { index: false, follow: false } }),
};

export function languageAlternates(page: LocalizedPage) {
  const english = pagePath("en", page);
  return { en: english, fr: pagePath("fr", page), "x-default": english };
}

export function pageMetadata({
  language, page, title, description, image,
}: {
  language: Language;
  page: LocalizedPage;
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const canonical = pagePath(language, page);
  const socialImage = image ?? {
    url: "/images/portfolio-share.png",
    width: 1200,
    height: 630,
    alt: language === "fr" ? "Stella Petrescu, développeuse full-stack" : "Stella Petrescu, full-stack developer",
  };

  return {
    title,
    description,
    alternates: { canonical, languages: languageAlternates(page) },
    ...((isPreviewDeployment || page === "resume") && {
      robots: { index: false, follow: !isPreviewDeployment },
    }),
    openGraph: {
      title, description, type: "website", siteName: portfolio.title,
      locale: language === "fr" ? "fr_FR" : "en_US",
      alternateLocale: language === "fr" ? "en_US" : "fr_FR",
      url: canonical, images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: socialImage.url, alt: socialImage.alt }] },
  };
}

export function resumeMetadata(language: Language): Metadata {
  return pageMetadata({
    language, page: "resume",
    title: `${language === "fr" ? "CV" : "Résumé"} | ${portfolioName}`,
    description: language === "fr"
      ? "Consultez et téléchargez le CV de Stella Petrescu, développeuse full-stack."
      : "Read and download the résumé of Stella Petrescu, a full-stack developer.",
  });
}

export function toolkitMetadata(language: Language): Metadata {
  return pageMetadata({
    language, page: "toolkit",
    title: `${language === "fr" ? "Compétences techniques" : "Technical Toolkit"} | ${portfolioName}`,
    description: language === "fr"
      ? "Explorez les technologies et les outils que j’utilise pour le développement web, logiciel et les données."
      : "Explore the technologies and tools I use for web development, software and data.",
  });
}
