"use client";

import { ArrowUpRight, Maximize, Minimize, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs, type TextContent } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import { ui, type Language } from "@/data/language";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

// React-PDF skips the PDF structure tree in custom text mode. Keep the selectable
// text and use the named HTML links in ResumePage instead of broken annotation references.
function renderPlainText({ str }: { str: string }) {
  return str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function readPageText({ items }: TextContent) {
  return items.map((item) => "str" in item ? item.str + (item.hasEOL ? "\n" : "") : "").join("").trim();
}

export default function ResumeViewer({ file, language }: { file: string; language: Language }) {
  const labels = ui[language];
  const viewer = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pages, setPages] = useState(0);
  const [pageText, setPageText] = useState<readonly string[]>([]);
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [source, setSource] = useState<{ data: Uint8Array } | null>(null);

  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const response = await fetch(file, { signal: request.signal });
        if (!response.ok) throw new Error("PDF request failed");
        const data = new Uint8Array(await response.arrayBuffer());
        if (!request.signal.aborted) setSource({ data });
      } catch {
        if (!request.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => request.abort();
  }, [file]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    const updateFullscreen = () => setFullscreen(document.fullscreenElement === viewer.current);
    setCanFullscreen(document.fullscreenEnabled);
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => {
      observer.disconnect();
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === viewer.current) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch {
      setCanFullscreen(false);
    }
  }

  const fullscreenLabel = fullscreen ? labels.pdfExitFullscreen : labels.pdfFullscreen;
  const loadError = () => setFailed(true);
  const pageWidth = Math.max(1, Math.floor(Math.min(width, 800) * zoom / 100));

  return (
    <section className="resume-viewer" aria-label={labels.pdfPreview} ref={viewer}>
      <div className="resume-toolbar" role="group" aria-label={labels.pdfPreview}>
        <button type="button" aria-label={labels.pdfZoomOut} title={labels.pdfZoomOut} disabled={!pages || failed || zoom <= 75} onClick={() => setZoom(zoom - 25)}><Minus size={17} aria-hidden="true" /></button>
        <output aria-live="polite">{zoom}%</output>
        <button type="button" aria-label={labels.pdfZoomIn} title={labels.pdfZoomIn} disabled={!pages || failed || zoom >= 200} onClick={() => setZoom(zoom + 25)}><Plus size={17} aria-hidden="true" /></button>
        {canFullscreen && <button type="button" aria-label={fullscreenLabel} title={fullscreenLabel} onClick={toggleFullscreen}>{fullscreen ? <Minimize size={17} aria-hidden="true" /> : <Maximize size={17} aria-hidden="true" />}</button>}
        <a href={file} target="_blank" rel="noopener noreferrer" aria-label={labels.openPdf} title={labels.openPdf}><ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="resume-document" ref={viewport} tabIndex={0} role="region" aria-label={labels.pdfPreview}>
        {failed ? <p role="status">{labels.pdfError}</p> : source ? (
          <>
            {!pages && <p role="status">{labels.pdfLoading}</p>}
            <div aria-hidden="true">
              <Document file={source} loading={null} error="" onLoadError={loadError}
                onLoadSuccess={({ numPages }) => setPages(numPages)}>
                {width > 0 && Array.from({ length: pages }, (_, index) => (
                  <Page key={index + 1} pageNumber={index + 1} width={pageWidth}
                    renderAnnotationLayer={false} customTextRenderer={renderPlainText}
                    onGetTextSuccess={(text) => {
                      const content = readPageText(text);
                      setPageText((previous) => {
                        if (previous[index] === content) return previous;
                        const next = [...previous];
                        next[index] = content;
                        return next;
                      });
                    }}
                    onLoadError={loadError} onRenderError={loadError} loading={null} />
                ))}
              </Document>
            </div>
          </>
        ) : <p role="status">{labels.pdfLoading}</p>}
      </div>
      {pageText.some(Boolean) && (
        <div className="sr-only select-none">
          <h2>{language === "fr" ? "Texte du CV" : "Résumé text"}</h2>
          {pageText.map((text, index) => <p key={index} className="whitespace-pre-line">{text}</p>)}
        </div>
      )}
      <p className="resume-page-count">{pages > 0 && !failed ? `${labels.pdfPages} · ${pages}` : ""}</p>
    </section>
  );
}
