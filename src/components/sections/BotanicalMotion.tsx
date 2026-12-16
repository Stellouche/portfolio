"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Language } from "@/data/language";
import { animateStatistic } from "./statisticMotion";

export default function BotanicalMotion({ children, language, variant = "hero" }: {
  children: ReactNode;
  language: Language;
  variant?: "hero" | "about";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero || !("IntersectionObserver" in window)) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const counters = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-count]"), (element) => ({
      element,
      value: Number(element.dataset.heroCount),
      finalText: element.textContent ?? "",
    }));
    const decimal = new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const events = new AbortController();
    const aboutGroups = Array.from(hero.querySelectorAll<HTMLElement>("[data-about-reveal]"));
    let visible = false;
    let cancelCounter: (() => void) | undefined;

    function finishCounters() {
      cancelCounter?.();
      for (const { element, finalText } of counters) element.textContent = finalText;
    }

    function play() {
      if (!hero || reduced.matches) return;
      hero.dataset.entering = "";
      if (!counters.length) return;
      cancelCounter = animateStatistic((eased) => {
        for (const { element, value } of counters) {
          element.textContent = Number.isInteger(value) ? String(Math.round(value * eased)) : decimal.format(value * eased) + "+";
        }
      }, finishCounters);
    }

    const heroObserver = variant === "hero" ? new IntersectionObserver(([entry]) => {
      const next = entry.isIntersecting;
      if (next === visible) return;
      visible = next;
      if (next) play();
      else {
        delete hero.dataset.entering;
        finishCounters();
      }
    }, { threshold: .12 }) : null;
    heroObserver?.observe(hero);

    const revealObserver = aboutGroups.length ? new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        const group = target as HTMLElement;
        const revealRatio = group.classList.contains("about-heading") ? .24 : .1;
        if (intersectionRatio >= revealRatio && !reduced.matches && !group.hasAttribute("data-entering")) {
          group.dataset.entering = "";
        }
      }
    }, { threshold: [.1, .24] }) : null;

    // Keep the reveal latched through small changes at the viewport edge.
    const exitObserver = aboutGroups.length ? new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) target.removeAttribute("data-entering");
      }
    }, { rootMargin: "32px 0px" }) : null;
    for (const group of aboutGroups) {
      revealObserver?.observe(group);
      exitObserver?.observe(group);
    }

    function clearReveal() {
      delete hero?.dataset.entering;
      for (const group of aboutGroups) group.removeAttribute("data-entering");
    }

    reduced.addEventListener("change", () => {
      clearReveal();
      finishCounters();
    }, { signal: events.signal });

    return () => {
      heroObserver?.disconnect();
      revealObserver?.disconnect();
      exitObserver?.disconnect();
      events.abort();
      clearReveal();
      finishCounters();
    };
  }, [language, variant]);

  return <section ref={ref} id={variant === "hero" ? "home" : "about"} tabIndex={-1} aria-labelledby={`${variant}-title`} className={`${variant} botanical`}>{children}</section>;
}
