"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ProjectsMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const targets = root.querySelectorAll("[data-project-reveal]");
    const enter = new IntersectionObserver((entries) => {
      for (const { intersectionRatio, target } of entries) {
        if (intersectionRatio >= .12) target.setAttribute("data-project-arrived", "");
      }
    }, { threshold: .12 });
    const leave = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) target.removeAttribute("data-project-arrived");
      }
    }, { rootMargin: "32px 0px" });
    for (const target of targets) {
      enter.observe(target);
      leave.observe(target);
    }
    return () => {
      enter.disconnect();
      leave.disconnect();
      for (const target of targets) target.removeAttribute("data-project-arrived");
    };
  }, []);

  return <section ref={section} className="projects-section botanical" id="projects" tabIndex={-1} aria-labelledby="projects-title">{children}</section>;
}
