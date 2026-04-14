"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Mail, Github, Facebook, ArrowUpRight, MessageSquare, MapPin } from "lucide-react";
import { GithubPopup } from "./github-popup";

export function Contact() {
  const { t } = useLanguage();
  const [isGithubOpen, setIsGithubOpen] = useState(false);

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-primary/10 via-blue-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="max-w-6xl mx-auto glass rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          
          {/* Inner Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[300px] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            
            {/* Left Column: Typography & Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-8 w-fit">
                <MessageSquare className="w-4 h-4" />
                <span>{t("contact.title")}</span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-black font-display leading-tight mb-6">
                {t("contact.build")} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
                  {t("contact.something")}
                </span> <br/>
                {t("contact.great")}
              </h2>
              
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-12 max-w-md">
                {t("contact.ready")}
              </p>

              <div className="space-y-6">
                <a 
                  href="mailto:songtulap001@gmail.com"
                  className="flex items-center gap-4 group w-fit"
                >
                  <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 font-medium mb-1">{t("contact.email")}</p>
                    <p className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-primary transition-colors">songtulap001@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-zinc-500" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 font-medium mb-1">{t("contact.location")}</p>
                    <p className="text-xl font-bold text-zinc-900 dark:text-white">{t("contact.vietnam")}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive Visual / Socials */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <div className="bg-white/50 dark:bg-black/50 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 border border-zinc-200 dark:border-white/10 shadow-2xl relative overflow-hidden group">
                
                {/* Decorative mesh */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
                
                <h3 className="text-2xl font-bold font-display mb-8 relative z-10">{t("contact.connect")}</h3>
                
                <div className="flex flex-col gap-4 relative z-10">
                  <a 
                    href="https://www.facebook.com/quochom11111/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 hover:bg-blue-500 hover:text-white transition-all duration-300 group/link"
                  >
                    <div className="flex items-center gap-4">
                      <Facebook className="w-8 h-8" />
                      <span className="text-xl font-bold">{t("contact.facebook")}</span>
                    </div>
                    <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-4 translate-y-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all duration-300" />
                  </a>

                  <button 
                    onClick={() => setIsGithubOpen(true)}
                    className="flex items-center justify-between p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 group/link text-left"
                  >
                    <div className="flex items-center gap-4">
                      <Github className="w-8 h-8" />
                      <span className="text-xl font-bold">{t("contact.github")}</span>
                    </div>
                    <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-4 translate-y-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all duration-300" />
                  </button>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-primary to-blue-500 rounded-full blur-3xl opacity-30"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      <GithubPopup isOpen={isGithubOpen} onClose={() => setIsGithubOpen(false)} />
    </section>
  );
}
