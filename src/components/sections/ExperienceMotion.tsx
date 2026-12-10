"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Language } from "@/data/language";
import { animateStatistic } from "./statisticMotion";

export default function ExperienceMotion({ children, language }: { children: ReactNode; language: Language }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const targets = root.querySelectorAll("[data-experience-reveal]");
    const enter = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio >= .12) target.setAttribute("data-experience-arrived", "");
      }
    }, { threshold: .12 });
    const leave = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) target.removeAttribute("data-experience-arrived");
      }
    }, { rootMargin: "32px 0px" });
    for (const target of targets) {
      enter.observe(target);
      leave.observe(target);
    }
    const stats = root.querySelector(".experience-stats");
    const values = Array.from(stats?.querySelectorAll<HTMLElement>("[data-experience-count]") ?? [], (element) => ({
      element,
      container: element.parentElement,
      count: Number(element.dataset.experienceCount),
      prefix: element.dataset.prefix ?? "",
      suffix: element.dataset.suffix ?? "",
      finalText: element.textContent,
    }));
    const numbers = new Intl.NumberFormat(language);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelStats: (() => void) | undefined;
    let statsVisible = false;
    function finishStats() {
      cancelStats?.();
      for (const { element, container, finalText } of values) {
        container?.style.removeProperty("scale");
        if (element.textContent !== finalText) element.textContent = finalText;
      }
    }
    function renderStats(eased: number) {
      for (const { element, container, count, prefix, suffix } of values) {
        if (container) container.style.scale = String(.88 + .12 * eased);
        const text = prefix + numbers.format(Math.round(count * eased)).replace(/\u202f/g, "\u00a0") + suffix;
        if (element.textContent !== text) element.textContent = text;
      }
    }
    const statsObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        statsVisible = false;
        finishStats();
      } else if (entry.intersectionRatio >= .12 && !statsVisible) {
        statsVisible = true;
        if (!reduced.matches) {
          renderStats(0);
          cancelStats = animateStatistic(renderStats, finishStats);
        }
      }
    }, { threshold: [0, .12] });
    if (stats) statsObserver.observe(stats);
    reduced.addEventListener("change", finishStats);
    return () => {
      enter.disconnect();
      leave.disconnect();
      statsObserver.disconnect();
      reduced.removeEventListener("change", finishStats);
      finishStats();
      for (const target of targets) target.removeAttribute("data-experience-arrived");
    };
  }, [language]);

  return <section ref={section} className="experience-section botanical" id="experience" tabIndex={-1} aria-labelledby="experience-title">{children}</section>;
}
