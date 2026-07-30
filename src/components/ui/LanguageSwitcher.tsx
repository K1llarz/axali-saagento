import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

type LanguageSwitcherProps = {
  mobile?: boolean;
};

export function LanguageSwitcher({ mobile = false }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
  };

  const toggleLanguage = () => {
    changeLanguage(i18n.language === "en" ? "ka" : "en");
  };

  if (mobile) {
    return (
      <button 
        onClick={toggleLanguage}
        className="flex items-center text-primary dark:text-white font-medium"
      >
        <Globe className="w-5 h-5 mr-2" />
        {i18n.language === "en" ? "ქართული (KA)" : "English (EN)"}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-md shrink-0">
      <button 
        onClick={() => changeLanguage("en")}
        className={`px-2 py-0.5 text-xs font-bold rounded shadow-sm transition-colors ${i18n.language === "en" ? "bg-white dark:bg-neutral-700 text-accent dark:text-accent" : "text-neutral-400 dark:text-neutral-500 hover:text-primary dark:hover:text-white"}`}
      >
        EN
      </button>
      <button 
        onClick={() => changeLanguage("ka")}
        className={`px-2 py-0.5 text-xs font-bold rounded shadow-sm transition-colors ${i18n.language === "ka" ? "bg-white dark:bg-neutral-700 text-accent dark:text-accent" : "text-neutral-400 dark:text-neutral-500 hover:text-primary dark:hover:text-white"}`}
      >
        KA
      </button>
    </div>
  );
}
