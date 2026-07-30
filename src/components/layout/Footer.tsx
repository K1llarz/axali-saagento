import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <div className="bg-white dark:bg-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="text-xl font-bold tracking-tight text-primary dark:text-white underline decoration-accent decoration-2 underline-offset-4 flex items-center gap-2 uppercase mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
                </div>
                Agency
              </Link>
              <p className="text-neutral-500 dark:text-neutral-400 max-w-sm">
                {t("hero.subtitle")}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary dark:text-white mb-4">{t("nav.services")}</h4>
              <ul className="space-y-2 text-neutral-500 dark:text-neutral-400">
                <li><Link to="/services" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("services.smo")}</Link></li>
                <li><Link to="/services" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("services.marketing")}</Link></li>
                <li><Link to="/services" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("services.branding")}</Link></li>
                <li><Link to="/services" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("services.web")}</Link></li>
                <li><Link to="/services" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("services.design")}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary dark:text-white mb-4">Agency</h4>
              <ul className="space-y-2 text-neutral-500 dark:text-neutral-400">
                <li><Link to="/about" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("nav.about")}</Link></li>
                <li><Link to="/portfolio" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("nav.portfolio")}</Link></li>
                <li><Link to="/contact" className="hover:text-accent dark:hover:text-accent transition-colors text-sm">{t("nav.contact")}</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-100 dark:border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-400 dark:text-neutral-500">
            <p>&copy; {year} Agency. {t("footer.rights")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
