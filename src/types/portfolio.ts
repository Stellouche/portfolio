import type { StaticImageData } from "next/image";
import type { Language } from "@/data/language";

export type Artwork = { src: string | StaticImageData; alt: string };

export type PublicLink = { label: string; href: string };

type Localized<T = string> = Record<Language, T>;

export type ExperienceAchievement = {
  id: string;
  icon: "people" | "analytics" | "security" | "billing" | "training" | "mentoring" | "code" | "tools";
  title: Localized;
  description: Localized;
  keywords?: Localized<readonly string[]>;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  start: `${number}-${number}`;
  end?: `${number}-${number}`;
  engagement: Localized;
  location: Localized;
  workMode?: Localized;
  copy: Localized<{
    title: string;
    shortTitle: string;
    summary: string;
    highlights: readonly string[];
    introduction: string;
    responsibilities: readonly string[];
  }>;
  tools: readonly string[];
  achievements: readonly ExperienceAchievement[];
};

export type Project = {
  slug: string;
  title: string;
  cardTitle?: string;
  category: "business" | "data" | "interactive" | "creative" | "multilingual" | "ecommerce";
  repository?: string;
  demo?: string | Localized;
  featuredTools: readonly string[];
  frontend: readonly string[];
  backend?: readonly string[];
  storage?: readonly string[];
  screenshots: readonly [{ image: StaticImageData; caption: Record<Language, string> }, ...{ image: StaticImageData; caption: Record<Language, string> }[]];
  copy: Record<Language, {
    title?: string;
    summary: string;
    introduction: string;
    problem: string;
    features: readonly string[];
    userExperience?: readonly string[];
    galleryNote?: string;
    architecture: string;
    development?: string;
  }>;
};
