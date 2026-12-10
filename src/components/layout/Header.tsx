import Link from "next/link";
import { navigationLinks, pagePath, ui, type Language, type LocalizedPage } from "@/data/language";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({ language, page }: { language: Language; page: LocalizedPage }) {
  const labels = ui[language];
  const navigation = navigationLinks(language);
  return (
    <header className="site-header botanical">
      <Link className="wordmark" href={pagePath(language) + "#home"}>Stella Petrescu<span>.</span></Link>
      <nav className="desktop-nav" aria-label={labels.navigation}>
        {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <LanguageSwitcher language={language} page={page} />
        <div className="header-contact"><Button href={pagePath(language, "contact")}>{labels.contact} <span aria-hidden="true">↗</span></Button></div>
        <MobileMenu navigation={navigation} labels={{ open: labels.openMenu, close: labels.closeMenu, navigation: labels.navigation }} />
      </div>
    </header>
  );
}
