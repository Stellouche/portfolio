"use client";

import { useEffect, useRef } from "react";
import "./CustomCursor.css";

const controls = "a[href], button, summary, [role=button], [role=link]";
const nativeControls = "input, textarea, select, label, iframe, embed, object, video, audio, dialog, [contenteditable], .resume-viewer, [data-native-cursor]";
const selectable = "p, h1, h2, h3, h4, h5, h6, blockquote, pre, code";

export default function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = cursor.current;
    if (!visual) return;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const forcedColors = window.matchMedia("(forced-colors: active)");
    const events = new AbortController();
    const { signal } = events;
    let target: Element | null = null;
    let position: { x: number; y: number } | null = null;

    function reset() {
      target?.removeAttribute("data-cursor-target");
      target = null;
      position = null;
      visual?.removeAttribute("data-visible");
    }

    function updateCursor(element: Element | null) {
      if (!visual || !position || !element || element.closest(nativeControls)) return reset();

      const drag = element.closest<HTMLElement>("[data-cursor-drag]");
      const control = element.closest(controls);
      if (!drag && !control && element.closest(selectable)) {
        reset();
        return;
      }

      visual.style.translate = `${position.x}px ${position.y}px`;
      visual.dataset.state = drag?.hasAttribute("data-dragging") ? "dragging" : drag ? "drag" : control ? "control" : "default";
      visual.dataset.dragLabel = drag?.dataset.cursorDrag ?? "";
      visual.dataset.visible = "";
      if (target !== element) {
        target?.removeAttribute("data-cursor-target");
        target = element;
        target.setAttribute("data-cursor-target", "");
      }
    }

    function refreshCursor() {
      if (position) updateCursor(document.elementFromPoint(position.x, position.y));
    }

    function update(event: PointerEvent) {
      const element = event.target;
      if (event.pointerType !== "mouse" ||
          !pointer.matches || reduced.matches || forcedColors.matches || !(element instanceof Element) ||
          document.hidden || !document.hasFocus()) return reset();

      position = { x: event.clientX, y: event.clientY };
      if (event.buttons && !window.getSelection()?.isCollapsed) reset();
      else updateCursor(element);
    }

    document.addEventListener("pointermove", update, { passive: true, signal });
    document.addEventListener("pointerdown", update, { passive: true, signal });
    document.addEventListener("pointerup", update, { passive: true, signal });
    document.documentElement.addEventListener("pointerleave", reset, { signal });
    document.addEventListener("pointercancel", reset, { signal });
    document.addEventListener("visibilitychange", reset, { signal });
    document.addEventListener("keydown", reset, { signal });
    document.addEventListener("click", reset, { signal });
    window.addEventListener("blur", reset, { signal });
    window.addEventListener("scroll", refreshCursor, { passive: true, capture: true, signal });
    window.addEventListener("resize", reset, { signal });
    window.addEventListener("popstate", reset, { signal });
    window.addEventListener("hashchange", reset, { signal });
    for (const media of [pointer, reduced, forcedColors]) media.addEventListener("change", reset, { signal });
    return () => {
      events.abort();
      reset();
    };
  }, []);

  return <div ref={cursor} className="portfolio-cursor" aria-hidden="true"><span /></div>;
}
