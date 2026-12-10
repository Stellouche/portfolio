"use client";

import dynamic from "next/dynamic";
import type { Language } from "@/data/language";

const ResumeViewer = dynamic(() => import("./ResumeViewer"), {
  ssr: false,
  loading: () => (
    <div className="resume-viewer" aria-busy="true">
      <div className="resume-toolbar" />
      <div className="resume-document" />
      <div className="resume-page-count" />
    </div>
  ),
});

export default function ResumePreview({ file, language }: { file: string; language: Language }) {
  return (
    <ResumeViewer key={file} file={file} language={language} />
  );
}
