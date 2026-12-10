import { ui, type Language } from "@/data/language";
import type { Metadata } from "next";
import { pageMetadata } from "@/data/metadata";
import { ArrowUpRight, Github, Globe2, Linkedin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import { contact } from "@/data/portfolio";

export function contactMetadata(language: Language): Metadata {
  const title = language === "fr" ? "Contacter Stella Petrescu" : "Contact | Stella Petrescu";
  const description = language === "fr"
    ? "Contactez Stella Petrescu, développeuse full-stack, par e-mail, sur GitHub ou sur LinkedIn."
    : "Get in touch with full-stack developer Stella Petrescu by email, on GitHub or on LinkedIn.";
  return pageMetadata({ language, page: "contact", title, description });
}

export default function ContactPage({ language }: { language: Language }) {
  const labels = ui[language];
  const emailHref = `mailto:${contact.email}`;
  return (
    <div className="site-shell contact-page-shell botanical" lang={language}>
      <a className="skip-link" href="#main-content">{labels.skip}</a>
      <Header language={language} page="contact" />
      <main id="main-content" className="contact-page" tabIndex={-1}>
        <div className="contact-page-layout">
          <div className="contact-page-heading">
            <p className="contact-kicker">{labels.contactEyebrow}</p>
            <h1>{labels.contactTitle[0]} <span>{labels.contactTitle[1]}</span></h1>
            <p className="contact-page-intro">{labels.contactIntro}</p>
            <p className="contact-availability">{labels.availability}</p>
            <p className="contact-location"><Globe2 size={17} aria-hidden="true" />{labels.contactLocation}</p>
          </div>
          <div className="contact-details">
            <section className="contact-email" aria-labelledby="contact-email-title">
              <h2 id="contact-email-title" className="contact-kicker">{labels.email}</h2>
              <a className="contact-email-address" href={emailHref}>{contact.email}</a>
              <div className="contact-page-actions">
                <CopyEmailButton email={contact.email} labels={{ copy: labels.copy, copied: labels.copied, failed: labels.copyFailed }} />
                <Button href={emailHref}>{labels.emailApp}<ArrowUpRight size={16} aria-hidden="true" /></Button>
              </div>
            </section>
            {[...contact.profiles].reverse().map(({ label, href }) => {
              const Icon = label === "GitHub" ? Github : Linkedin;
              return (
                <a key={href} className="contact-network" href={href} target="_blank" rel="noopener noreferrer">
                  <Icon size={21} aria-hidden="true" />
                  <span><strong>{label}</strong><span>{labels.contactProfiles[label]}</span></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                  <span className="sr-only">({labels.newTab})</span>
                </a>
              );
            })}
          </div>
        </div>
      </main>
      <Footer language={language} />
    </div>
  );
}
