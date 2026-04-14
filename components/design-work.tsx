"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { PenTool, Image as ImageIcon, Layers, Palette } from "lucide-react";

export function DesignWork() {
  const { t } = useLanguage();

  return (
    <section id="design" className="py-32 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 text-pink-500 font-medium text-sm mb-6">
            <Palette className="w-4 h-4" />
            <span>{t("design.creative")}</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display mb-6">
            {t("design.title")}
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            {t("design.desc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          {/* Large Featured Card (Figma) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 relative group rounded-[2rem] overflow-hidden glass p-8 md:p-12 min-h-[300px] flex flex-col justify-end"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
            
            <div className="absolute top-8 right-8 w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
              <PenTool className="w-10 h-10 text-pink-500" />
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-zinc-900 dark:text-white mb-3 font-display">
                {t("design.figma")}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-md">
                {t("design.figmaDesc")}
              </p>
            </div>
          </motion.div>

          {/* Small Card 1 (Graphics) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group rounded-[2rem] overflow-hidden glass p-8 flex flex-col items-center justify-center text-center min-h-[300px]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-500">
                <Layers className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 font-display">
                {t("design.graphics")}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                {t("design.graphicsDesc")}
              </p>
            </div>
          </motion.div>

          {/* Small Card 2 (Photo) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-3 relative group rounded-[2rem] overflow-hidden glass p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:rotate-[-10deg] transition-transform duration-500">
                <ImageIcon className="w-8 h-8 text-blue-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 font-display">
                  {t("design.photo")}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {t("design.photoDesc")}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex -space-x-4">
               {/* Decorative abstract circles */}
               <div className="w-12 h-12 rounded-full border-2 border-white/20 bg-blue-500/20 backdrop-blur-sm" />
               <div className="w-12 h-12 rounded-full border-2 border-white/20 bg-cyan-500/20 backdrop-blur-sm" />
               <div className="w-12 h-12 rounded-full border-2 border-white/20 bg-teal-500/20 backdrop-blur-sm" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
