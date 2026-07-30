import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../ui/Button";
import { ThemeToggle } from "../ui/ThemeToggle";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";

export function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.services"), path: "/services" },
    { name: t("nav.portfolio"), path: "/portfolio" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center w-full">
          {/* Left: Logo */}
          <div className="flex lg:w-48 justify-start shrink-0">
            <Link to="/" className="text-xl font-bold tracking-tight text-primary dark:text-white underline decoration-accent decoration-2 underline-offset-4 flex items-center gap-2 uppercase">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shrink-0">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
              </div>
              Agency
            </Link>
          </div>
          
          {/* Center: Nav */}
          <nav className="hidden lg:flex flex-1 justify-center items-center gap-6 min-w-0">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-accent dark:hover:text-accent whitespace-nowrap ${location.pathname === link.path ? "text-accent" : "text-neutral-600 dark:text-neutral-300"}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          {/* Right: Actions */}
          <div className="hidden lg:flex lg:w-48 justify-end items-center gap-3 shrink-0">
            <ThemeToggle />
            <LanguageSwitcher />
            <Link to="/contact" className="shrink-0">
              <Button size="sm" variant="primary" className="rounded-full">
                {t("hero.cta")}
              </Button>
            </Link>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-primary dark:text-white shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className="text-lg font-medium text-primary dark:text-white hover:text-accent dark:hover:text-accent px-2 py-1 rounded-md hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <LanguageSwitcher mobile />
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
