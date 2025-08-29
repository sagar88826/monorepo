import { useTranslation } from "react-i18next";
import { Button } from "@repo/ui";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "es" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <Button variant="outline" size="sm" onClick={toggleLanguage} className="min-w-[60px]">
      {i18n.language === "en" ? "🇪🇸 ES" : "🇺🇸 EN"}
    </Button>
  );
}
