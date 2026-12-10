import { ArrowUpRight } from "lucide-react";
import { pagePath, ui, type Language } from "@/data/language";
import Button from "@/components/ui/Button";

export default function Contact({ language }: { language: Language }) {
  const labels = ui[language];
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="contact-invitation botanical">
      <p className="contact-kicker contact-availability">{labels.availability}</p>
      <h2 id="contact-title">{labels.together[0]} <span>{labels.together[1]}</span></h2>
      <p className="contact-invitation-copy">{labels.invitation[0]}<br />{labels.invitation[1]}</p>
      <Button href={pagePath(language, "contact")}>{labels.contactCta}<ArrowUpRight size={17} aria-hidden="true" /></Button>
    </section>
  );
}
