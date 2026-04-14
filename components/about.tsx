"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Terminal, Sparkles, Code2, Cpu } from "lucide-react";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[150px]" />
      </div>

      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Left Column: Typography & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:w-5/12 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">
              <Sparkles className="w-4 h-4" />
              <span>{t("about.title")}</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black font-display leading-tight">
              {t("about.crafting")} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
                {t("about.digital")}
              </span> <br />
              {t("about.experiences")}
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t("about.description")}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div>
                <h4 className="text-3xl md:text-4xl font-black font-display text-zinc-900 dark:text-white mb-1">+02</h4>
                <p className="text-xs md:text-sm text-zinc-500 font-medium uppercase tracking-wider">{t("about.exp")}</p>
              </div>
              <div>
                <h4 className="text-3xl md:text-4xl font-black font-display text-zinc-900 dark:text-white mb-1">10+</h4>
                <p className="text-xs md:text-sm text-zinc-500 font-medium uppercase tracking-wider">{t("about.projects")}</p>
              </div>
              <div>
                <h4 className="text-3xl md:text-4xl font-black font-display text-zinc-900 dark:text-white mb-1">03</h4>
                <p className="text-xs md:text-sm text-zinc-500 font-medium uppercase tracking-wider">{t("about.companies")}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Modern Asymmetrical Grid */}
          <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Terminal Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="md:col-span-2 glass rounded-3xl p-1 overflow-hidden bg-zinc-900/90 dark:bg-black/90 backdrop-blur-2xl border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs text-zinc-400 font-mono">developer.ts</span>
              </div>
              <div className="p-6 font-mono text-sm md:text-base overflow-x-auto">
                <div className="flex gap-4"><span className="text-pink-500">const</span> <span className="text-blue-400">developer</span> <span className="text-pink-500">=</span> {'{'}</div>
                <div className="flex gap-4 pl-8"><span className="text-zinc-300">name:</span> <span className="text-green-400">'Van Quoc'</span>,</div>
                <div className="flex gap-4 pl-8"><span className="text-zinc-300">role:</span> <span className="text-green-400">'Frontend Developer'</span>,</div>
                <div className="flex gap-4 pl-8"><span className="text-zinc-300">passion:</span> <span className="text-green-400">'Building beautiful UIs'</span>,</div>
                <div className="flex gap-4 pl-8"><span className="text-zinc-300">skills:</span> ['React', 'Next.js', 'Tailwind']</div>
                <div className="flex gap-4">{'}'};</div>
              </div>
            </motion.div>

            {/* Clean Code Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-3xl p-8 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Code2 className="w-10 h-10 text-blue-500 mb-6" />
              <h3 className="text-xl font-bold mb-2 font-display">{t("about.cleanCode")}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">{t("about.cleanCodeDesc")}</p>
            </motion.div>

            {/* Performance Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-3xl p-8 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Cpu className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-2 font-display">{t("about.performance")}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">{t("about.performanceDesc")}</p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
