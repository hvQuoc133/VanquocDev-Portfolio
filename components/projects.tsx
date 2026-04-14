"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./language-provider";
import { ArrowRight, X } from "lucide-react";
import { SiTelegram, SiShopify, SiWordpress } from "react-icons/si";

export function Projects() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    {
      title: t("projects.telegram.title"),
      description: t("projects.telegram.desc"),
      caseStudy: t("projects.telegram.caseStudy"),
      role: "Lead Developer (Solo)",
      tech: ["Node.js", "Express.js", "TypeScript", "Telegram Bot API", "PostgreSQL", "React.js", "Vite", "Tailwind CSS", "Docker"],
      features: [
        "Modular architecture (Proposals, Reports, Docs, Rules)",
        "Session Management for multi-step flows",
        "Role-based access control (Admin/User)",
        "Google Apps Script (GAS) integration for Sheets/Drive",
        "Admin Dashboard for filtering and reporting",
      ],
      icon: <SiTelegram className="w-6 h-6 text-[#26A5E4]" />,
      color: "from-blue-500/20 to-cyan-500/20",
      accent: "bg-[#26A5E4]",
    },
    {
      title: t("projects.shopify.title"),
      description: t("projects.shopify.desc"),
      caseStudy: t("projects.shopify.caseStudy"),
      role: "Lead Developer (Solo)",
      tech: ["Shopify", "Liquid", "HTML/CSS", "JavaScript"],
      features: [
        "Custom UI/UX design",
        "Mobile responsive optimization",
        "Product & variant data integration",
        "Custom Liquid dev blocks",
        "Domain configuration",
      ],
      icon: <SiShopify className="w-6 h-6 text-[#95BF47]" />,
      color: "from-green-500/20 to-emerald-500/20",
      accent: "bg-[#95BF47]",
    },
    {
      title: t("projects.wordpress.title"),
      description: t("projects.wordpress.desc"),
      caseStudy: t("projects.wordpress.caseStudy"),
      role: "Lead Developer (Solo)",
      tech: ["WordPress", "PHP", "CSS", "JavaScript"],
      features: [
        "Advanced asymmetrical section design",
        "Cross-device responsiveness",
        "DOM-based CSS styling",
        "Telegram & Email form integration",
        "VPS & Cloudflare deployment",
      ],
      icon: <SiWordpress className="w-6 h-6 text-[#21759B]" />,
      color: "from-blue-600/20 to-indigo-500/20",
      accent: "bg-[#21759B]",
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            {t("projects.title")}
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Tabs List */}
          <div className="lg:w-1/3 flex flex-col gap-4">
            {projects.map((project, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`relative p-6 rounded-2xl text-left transition-all duration-300 overflow-hidden group ${
                  activeTab === index 
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-xl" 
                    : "glass hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {activeTab === index && (
                  <motion.div 
                    layoutId="activeProjectTab"
                    className="absolute inset-0 bg-zinc-900 dark:bg-white"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${activeTab === index ? "bg-zinc-800 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-800"}`}>
                      {project.icon}
                    </div>
                    <span className="font-bold font-display text-lg">{project.title}</span>
                  </div>
                  <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${activeTab === index ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-50"}`} />
                </div>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.4 }}
                className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden h-full flex flex-col"
              >
                <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${projects[activeTab].color} rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none`} />
                
                <div className="relative z-10 flex-grow">
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`w-3 h-3 rounded-full ${projects[activeTab].accent} animate-pulse`} />
                    <span className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                      {projects[activeTab].role}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-6 font-display text-zinc-900 dark:text-white">
                    {projects[activeTab].title}
                  </h3>
                  
                  <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
                    {projects[activeTab].description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white mb-4 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                        {t("projects.features")}
                      </h4>
                      <ul className="space-y-3">
                        {projects[activeTab].features.map((feature, i) => (
                          <motion.li 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={i} 
                            className="text-zinc-600 dark:text-zinc-400 flex items-start gap-3"
                          >
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${projects[activeTab].accent} flex-shrink-0`} />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white mb-4 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                        {t("projects.tech")}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {projects[activeTab].tech.map((tech, i) => (
                          <motion.span 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            key={i} 
                            className="text-sm px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 font-medium border border-zinc-200 dark:border-zinc-700"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-auto pt-6 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-medium hover:scale-105 transition-transform"
                  >
                    {t("projects.viewDetails")}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className={`h-32 bg-gradient-to-br ${projects[activeTab].color} relative`}>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-8 md:p-10 overflow-y-auto">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800`}>
                    {projects[activeTab].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold font-display text-zinc-900 dark:text-white">
                      {projects[activeTab].title}
                    </h3>
                    <p className="text-zinc-500 font-medium">{projects[activeTab].role}</p>
                  </div>
                </div>

                <div className="prose prose-zinc dark:prose-invert max-w-none">
                  {projects[activeTab].caseStudy.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 mb-6">
                      {paragraph.split('\n').map((line, lineIdx) => {
                        const isBullet = line.trim().startsWith('•');
                        const content = isBullet ? line.replace('•', '').trim() : line;
                        
                        // Parse bold text **text**
                        const parts = content.split(/\*\*(.*?)\*\*/g);
                        const formattedContent = parts.map((part, i) => 
                          i % 2 === 1 ? <strong key={i} className="text-zinc-900 dark:text-white font-bold">{part}</strong> : part
                        );

                        return (
                          <span key={lineIdx} className={`block ${isBullet ? 'pl-6 relative before:content-["•"] before:absolute before:left-2 before:text-primary mb-2' : 'mb-2'}`}>
                            {formattedContent}
                          </span>
                        );
                      })}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
