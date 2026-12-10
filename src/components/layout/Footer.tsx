import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { ui, type Language } from "@/data/language";
import { contact } from "@/data/portfolio";

export default function Footer({ language }: { language: Language }) {
  const labels = ui[language];
  return (
    <footer className="site-footer botanical">
      <div className="footer-row">
        <div>
          <p className="footer-name">Stella Petrescu<span>.</span></p>
          <p>{labels.footerRole}</p>
        </div>
        <ul className="footer-socials" aria-label={labels.social}>
          {contact.profiles.map(({ href, label }) => {
            const Icon = label === "GitHub" ? Github : Linkedin;
            return (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (${labels.newTab})`}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li><a href={`mailto:${contact.email}`} aria-label={labels.emailStella}><Mail size={18} aria-hidden="true" /></a></li>
        </ul>
      </div>
      <div className="footer-row footer-legal">
        <span>© 2026 Stella Petrescu</span>
        <a href="#top">{labels.top}<ArrowUp size={14} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
