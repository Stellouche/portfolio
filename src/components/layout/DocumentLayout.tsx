import type { ReactNode } from "react";
import type { Language } from "@/data/language";
import "@/app/globals.css";

export default function DocumentLayout({ children, language }: { children: ReactNode; language: Language }) {
  return (
    <html lang={language}>
      <body>
        {children}
      </body>
    </html>
  );
}
