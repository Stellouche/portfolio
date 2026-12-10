"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useRef, type ReactNode } from "react";

export default function ExperienceDialog({ id, title, trigger, triggerContext, close, eyebrow, headerDetails, children }: {
  id: string;
  title: string;
  trigger: string;
  triggerContext: string;
  close: string;
  eyebrow: string;
  headerDetails: ReactNode;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const backdropDown = useRef(false);
  const dialogId = `experience-dialog-${id}`;

  return (
    <>
      <button ref={opener} className="about-resume-link experience-details-trigger" type="button" aria-haspopup="dialog" aria-controls={dialogId}
        aria-label={`${trigger}: ${triggerContext}`} onClick={() => {
          const panel = dialog.current;
          if (!panel || panel.open) return;
          panel.showModal();
          panel.scrollTop = 0;
          closeButton.current?.focus({ preventScroll: true });
        }}>
        {trigger}<span className="about-resume-icon"><ArrowUpRight size={15} aria-hidden="true" /></span>
      </button>
      <dialog ref={dialog} className="experience-dialog" id={dialogId} aria-labelledby={`${dialogId}-title`}
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onPointerDown={(event) => { backdropDown.current = event.target === event.currentTarget; }}
        onClick={(event) => {
          if (backdropDown.current && event.target === event.currentTarget) dialog.current?.close();
          backdropDown.current = false;
        }}>
        <div className="experience-dialog-panel">
          <header className="experience-dialog-heading">
            <div>
              <p className="experience-eyebrow">{eyebrow}</p>
              <h2 id={`${dialogId}-title`}>{title}</h2>
              {headerDetails}
            </div>
            <button type="button" className="experience-dialog-close" ref={closeButton} aria-label={close} onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          {children}
        </div>
      </dialog>
    </>
  );
}
