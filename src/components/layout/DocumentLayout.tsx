import type { ReactNode } from "react";
import type { Language } from "@/data/language";
import "@/app/globals.css";
import "@/components/sections/Contact.css";
import CustomCursor from "./CustomCursor";

export default function DocumentLayout({ children, language }: { children: ReactNode; language: Language }) {
  return (
    <html lang={language}>
      <body>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
