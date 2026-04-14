"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Briefcase, ChevronDown } from "lucide-react";

export function Experience() {
  const { t } = useLanguage();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const experiences = [
    {
      company: t("experience.smads.company"),
      time: t("experience.smads.time"),
      role: t("experience.smads.role"),
      status: "ON",
      desc: [
        t("experience.smads.desc1"),
        t("experience.smads.desc2"),
        t("experience.smads.desc3"),
        t("experience.smads.desc4"),
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      company: t("experience.rose.company"),
      time: t("experience.rose.time"),
      role: t("experience.rose.role"),
      status: "OFF",
      desc: [
        t("experience.rose.desc1"),
        t("experience.rose.desc2"),
        t("experience.rose.desc3"),
        t("experience.rose.desc4"),
        t("experience.rose.desc5"),
      ],
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="container px-6 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            <Briefcase className="w-4 h-4" />
            <span>{t("experience.title")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            {t("experience.title")}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Line Background */}
          <div className="absolute left-[27px] md:left-1/2 top-4 bottom-4 w-1 bg-zinc-200 dark:bg-zinc-800 -translate-x-1/2 rounded-full overflow-hidden">
            {/* Animated Fill Line (Pouring Water Effect) */}
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-blue-500"
              initial={{ height: "0%" }}
              animate={{
                height: expandedIndex === null ? "0%" : `${((expandedIndex + 1) / experiences.length) * 100}%`
              }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isExpanded = expandedIndex === index;
              const isEven = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col md:flex-row items-start md:items-center group">

                  {/* Timeline Dot */}
                  <div className={`absolute left-[27px] md:left-1/2 w-4 h-4 rounded-full border-4 -translate-x-1/2 mt-6 md:mt-0 z-10 transition-all duration-500 ${expandedIndex !== null && expandedIndex >= index ? 'bg-primary border-primary scale-125' : 'bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700'} group-hover:scale-150`} />

                  {/* Content Container */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:ml-auto"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      className="glass rounded-3xl p-6 relative overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                    >
                      <div className={`absolute top-0 ${isEven ? "right-0" : "left-0"} w-32 h-32 bg-gradient-to-br ${exp.color} rounded-full blur-[60px] opacity-20 pointer-events-none`} />

                      <div className="relative z-10">
                        <div className={`flex items-center gap-3 mb-4 ${isEven ? "md:justify-end" : ""}`}>
                          <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold tracking-wider text-zinc-500">
                            {exp.time}
                          </span>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold tracking-wider ${exp.status === 'ON' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-zinc-500/10 text-zinc-500 border border-zinc-500/20'}`}>
                            {exp.status === 'ON' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
                            {exp.status}
                          </span>
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold font-display text-zinc-900 dark:text-white mb-1">
                          {exp.company}
                        </h3>
                        <p className="text-primary font-medium mb-4">{exp.role}</p>

                        <div className={`flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors ${isExpanded ? "text-primary" : "group-hover:text-zinc-900 dark:group-hover:text-white"} ${isEven ? "md:justify-end" : ""}`}>
                          <span>{isExpanded ? "Show less" : "Read more"}</span>
                          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        </div>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              className="overflow-hidden"
                            >
                              <ul className={`space-y-3 text-zinc-600 dark:text-zinc-400 text-sm md:text-base ${isEven ? "md:text-right" : "text-left"}`}>
                                {exp.desc.map((item, i) => (
                                  <li key={i} className={`flex items-start gap-3 ${isEven ? "md:flex-row-reverse" : ""}`}>
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
