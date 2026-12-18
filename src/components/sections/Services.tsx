"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { pagePath, type Language } from "@/data/language";
import { serviceLabels, services } from "@/data/services";
import ServiceIllustration from "./ServiceIllustration";
import "./Services.css";

export default function Services({ language }: { language: Language }) {
  const labels = serviceLabels[language];
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null);
  const suppressClick = useRef(false);
  const total = services.length;
  const middle = Math.floor(total / 2);

  useEffect(() => {
    const root = section.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      root.dataset.servicesVisible = "";
      observer.disconnect();
    }, { threshold: .12 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    setActive((current) => (current + direction + total) % total);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  }

  function updateDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.dragging && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
      gesture.current = null;
      return;
    }
    if (!start.dragging && Math.abs(dx) > 10) {
      start.dragging = true;
      suppressClick.current = true;
      event.currentTarget.dataset.dragging = "";
    }
    if (start.dragging) event.currentTarget.style.setProperty("--service-drag", `${Math.max(-110, Math.min(110, dx * .65))}px`);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (start?.id === event.pointerId) {
      const dx = event.clientX - start.x;
      if (event.type === "pointerup" && start.dragging && Math.abs(dx) > 36) move(dx < 0 ? 1 : -1);
      gesture.current = null;
    }
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--service-drag");
  }

  return (
    <section ref={section} id="services" className="services" aria-labelledby="services-title" tabIndex={-1}>
      <div className="services-inner">
        <div className="services-intro">
          <p className="services-eyebrow">{labels.eyebrow}</p>
          <h2 id="services-title">{labels.title[0]} <em>{labels.title[1]}</em></h2>
          <p className="services-description">{labels.intro}</p>
          <Link className="about-resume-link services-contact" href={pagePath(language, "contact")}>
            {labels.cta}<span className="about-resume-icon"><ArrowUpRight size={17} aria-hidden="true" /></span>
          </Link>
        </div>
        <div className="services-carousel" onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const direction = event.key === "ArrowLeft" ? -1 : 1;
          if (event.target instanceof HTMLElement && event.target.closest(".service-card")) {
            const cards = event.currentTarget.querySelectorAll<HTMLButtonElement>(".service-card");
            cards[(active + direction + total) % total]?.focus({ preventScroll: true });
          }
          move(direction);
        }}>
          <div className="services-stage" data-cursor-drag={labels.drag} onPointerDown={startDrag} onPointerMove={(event) => {
            updateDrag(event);
            if (event.pointerType === "mouse" && gesture.current?.dragging && !event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.setPointerCapture(event.pointerId);
            }
          }} onPointerLeave={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) finishDrag(event);
          }} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
            onClickCapture={(event) => {
              if (suppressClick.current && event.detail > 0) {
                event.stopPropagation();
                suppressClick.current = false;
              }
            }}>
            {services.map((service, index) => {
              const distance = (index - active + total + middle) % total - middle;
              const offset = { "--service-offset": distance, "--service-depth": Math.abs(distance) } as CSSProperties;
              return (
                <button key={service.id} type="button" className="service-card" style={offset}
                  data-distance={Math.abs(distance)} aria-hidden={Math.abs(distance) > 1}
                  aria-pressed={index === active} aria-label={service[language][0]}
                  tabIndex={Math.abs(distance) > 1 ? -1 : 0} onClick={() => setActive(index)}>
                  <ServiceIllustration id={service.id} />
                  <span>{service[language][0]}</span>
                </button>
              );
            })}
          </div>
          <div className="services-controls">
            <button type="button" className="icon-button" aria-label={labels.previous} onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <span className="services-progress" aria-hidden="true">
              <span>{String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
              <span className="services-track" style={{ "--service-progress": (active + 1) / total } as CSSProperties} />
            </span>
            <button type="button" className="icon-button" aria-label={labels.next} onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
          <div className="services-details" aria-live="polite" aria-atomic="true">
            {services.map((service, index) => {
              const [title, description, keywords] = service[language];
              return <article key={service.id} data-selected={index === active} aria-hidden={index !== active}>
                <h3>{title}</h3>
                <p>{description}</p>
                {keywords && <p className="services-keywords">{keywords}</p>}
              </article>;
            })}
          </div>
        </div>
      </div>
      <div className="services-ownership">
        <h3>{labels.ownershipTitle}</h3>
        <p>{labels.ownershipDescription}</p>
      </div>
    </section>
  );
}
