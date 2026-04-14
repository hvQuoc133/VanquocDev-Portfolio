"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Sun, Globe, Home, User, Code2, Briefcase, Mail } from "lucide-react";
import { useLanguage } from "./language-provider";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["home", "about", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: t("nav.home"), icon: <Home className="w-5 h-5" /> },
    { id: "about", label: t("nav.about"), icon: <User className="w-5 h-5" /> },
    { id: "skills", label: t("nav.skills"), icon: <Code2 className="w-5 h-5" /> },
    { id: "projects", label: t("nav.projects"), icon: <Briefcase className="w-5 h-5" /> },
    { id: "contact", label: t("nav.contact"), icon: <Mail className="w-5 h-5" /> },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 transition-all duration-300 ${
          scrolled ? "pt-2" : "pt-6"
        } hidden md:flex`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="glass rounded-full px-6 py-3 flex items-center gap-8 shadow-lg shadow-primary/10">
          <nav className="flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? "text-zinc-900 dark:text-zinc-100"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSectionDesktop"
                    className="absolute inset-0 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 border-l border-zinc-200 dark:border-zinc-800 pl-8">
            <button
              onClick={() => setLanguage(language === "en" ? "vi" : "en")}
              className="flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              aria-label="Toggle language"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase">{language}</span>
            </button>
            
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              aria-label="Toggle theme"
            >
              <Sun className="w-4 h-4 hidden dark:block" />
              <Moon className="w-4 h-4 block dark:hidden" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Top Controls (Theme & Lang) */}
      <div className="fixed top-4 right-4 z-50 flex md:hidden items-center gap-2 glass rounded-full p-2 shadow-lg">
        <button
          onClick={() => setLanguage(language === "en" ? "vi" : "en")}
          className="p-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          aria-label="Toggle language"
        >
          <span className="uppercase">{language}</span>
        </button>
        <div className="w-px h-4 bg-zinc-200 dark:bg-zinc-800" />
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          aria-label="Toggle theme"
        >
          <Sun className="w-4 h-4 hidden dark:block" />
          <Moon className="w-4 h-4 block dark:hidden" />
        </button>
      </div>

      {/* Mobile Bottom Navigation (Dynamic Island Style) */}
      <motion.div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%] max-w-sm"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.5 }}
      >
        <div className="glass rounded-full px-2 py-2 flex items-center justify-between shadow-2xl shadow-primary/20 border border-white/10 bg-zinc-900/90 dark:bg-black/90 backdrop-blur-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative p-3 rounded-full flex items-center justify-center transition-colors ${
                activeSection === item.id
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeSectionMobile"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.icon}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </>
  );
}
