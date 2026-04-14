"use client";

import { useState } from "react";
import { useLanguage } from "./language-provider";
import { motion } from "framer-motion";
import { Mail, Github, Facebook, ArrowRight } from "lucide-react";
import { GithubPopup } from "./github-popup";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [isGithubOpen, setIsGithubOpen] = useState(false);

  const socialLinks = [
    { name: t("contact.email"), icon: <Mail className="w-5 h-5" />, href: "mailto:songtulap001@gmail.com" },
    { name: t("contact.facebook"), icon: <Facebook className="w-5 h-5" />, href: "https://www.facebook.com/quochom11111/" },
    {
      name: t("contact.github"),
      icon: <Github className="w-5 h-5" />,
      href: "#",
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        setIsGithubOpen(true);
      }
    },
  ];

  const navLinks = [
    { name: t("nav.home"), href: "#home" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.skills"), href: "#skills" },
    { name: t("nav.projects"), href: "#projects" },
    { name: t("nav.contact"), href: "#contact" },
  ];

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-black/20">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/4 w-full max-w-3xl h-64 bg-gradient-to-b from-primary/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand & Bio (Left) */}
          <div className="md:col-span-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400">
                VanquocDev
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-md leading-relaxed">
                {t("footer.bio")}
              </p>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm mb-8">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("footer.available")}</span>
              </div>

              {/* Framework Logos */}
              <div className="flex gap-4 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-6 h-6" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" alt="Next.js" className="w-6 h-6 dark:invert" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" className="w-6 h-6" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="TypeScript" className="w-6 h-6" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" alt="Figma" className="w-6 h-6" />
              </div>
            </motion.div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Links (Right) */}
          <div className="md:col-span-6 lg:col-span-5 grid grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-lg font-bold mb-6 text-zinc-900 dark:text-white font-display">{t("footer.nav")}</h3>
              <ul className="space-y-4">
                {navLinks.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary transition-colors inline-flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-bold mb-6 text-zinc-900 dark:text-white font-display">{t("footer.connect")}</h3>
              <ul className="space-y-4">
                {socialLinks.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      onClick={link.onClick}
                      target={link.onClick ? undefined : "_blank"}
                      rel={link.onClick ? undefined : "noopener noreferrer"}
                      className="text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary transition-colors inline-flex items-center gap-3 group"
                    >
                      <span className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        {link.icon}
                      </span>
                      <span className="font-medium">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800"
        >
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
            © {currentYear} VanquocDev. {t("footer.rights")}
          </p>
        </motion.div>
      </div>

      <GithubPopup isOpen={isGithubOpen} onClose={() => setIsGithubOpen(false)} />
    </footer>
  );
}
