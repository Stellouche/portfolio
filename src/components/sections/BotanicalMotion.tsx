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
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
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
    let haloFrame = 0;
    let haloX = 0;
    let haloY = 0;
    let targetX = 0;
    let targetY = 0;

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

    function resetHalo() {
      cancelAnimationFrame(haloFrame);
      haloFrame = 0;
      hero?.style.removeProperty("--halo-x");
      hero?.style.removeProperty("--halo-y");
    }

    function updateHalo() {
      haloX += (targetX - haloX) * .16;
      haloY += (targetY - haloY) * .16;
      hero?.style.setProperty("--halo-x", `${haloX}px`);
      hero?.style.setProperty("--halo-y", `${haloY}px`);
      haloFrame = Math.hypot(targetX - haloX, targetY - haloY) > .5 ? requestAnimationFrame(updateHalo) : 0;
    }

    const heroObserver = variant === "hero" ? new IntersectionObserver(([entry]) => {
      const next = entry.isIntersecting;
      if (next === visible) return;
      visible = next;
      if (next) play();
      else {
        delete hero.dataset.entering;
        finishCounters();
        resetHalo();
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

    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || !finePointer.matches || reduced.matches) return;
      const box = hero.getBoundingClientRect();
      if (!hero.style.getPropertyValue("--halo-x")) {
        haloX = box.width * (variant === "hero" ? .7 : .2);
        haloY = box.height * (variant === "hero" ? .4 : .5);
      }
      targetX = event.clientX - box.left;
      targetY = event.clientY - box.top;
      if (!haloFrame) haloFrame = requestAnimationFrame(updateHalo);
    }, { passive: true, signal: events.signal });
    hero.addEventListener("pointerleave", resetHalo, { signal: events.signal });
    finePointer.addEventListener("change", resetHalo, { signal: events.signal });
    reduced.addEventListener("change", () => {
      clearReveal();
      finishCounters();
      resetHalo();
    }, { signal: events.signal });

    return () => {
      heroObserver?.disconnect();
      revealObserver?.disconnect();
      exitObserver?.disconnect();
      events.abort();
      clearReveal();
      finishCounters();
      resetHalo();
    };
  }, [language, variant]);

  return <section ref={ref} id={variant === "hero" ? "home" : "about"} tabIndex={-1} aria-labelledby={`${variant}-title`} className={`${variant} botanical`}>{children}</section>;
}
