"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { 
  SiHtml5, SiSass, SiJavascript, SiTypescript, 
  SiReact, SiNextdotjs, SiNodedotjs, SiBootstrap, 
  SiTailwindcss, SiPostgresql, SiSqlite, 
  SiGit, SiGithub, SiDocker, SiCloudflare 
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";

export function Skills() {
  const { t } = useLanguage();

  const skillsRow1 = [
    { name: "HTML5", icon: <SiHtml5 className="w-8 h-8 text-[#E34F26]" /> },
    { name: "SCSS", icon: <SiSass className="w-8 h-8 text-[#CC6699]" /> },
    { name: "JavaScript", icon: <SiJavascript className="w-8 h-8 text-[#F7DF1E]" /> },
    { name: "TypeScript", icon: <SiTypescript className="w-8 h-8 text-[#3178C6]" /> },
    { name: "React.js", icon: <SiReact className="w-8 h-8 text-[#61DAFB]" /> },
    { name: "Next.js", icon: <SiNextdotjs className="w-8 h-8 text-black dark:text-white" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="w-8 h-8 text-[#06B6D4]" /> },
    { name: "Bootstrap", icon: <SiBootstrap className="w-8 h-8 text-[#7952B3]" /> },
  ];

  const skillsRow2 = [
    { name: "Node.js", icon: <SiNodedotjs className="w-8 h-8 text-[#339933]" /> },
    { name: "SQL Server", icon: <FaDatabase className="w-8 h-8 text-[#CC2927]" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="w-8 h-8 text-[#4169E1]" /> },
    { name: "SQLite", icon: <SiSqlite className="w-8 h-8 text-[#003B57]" /> },
    { name: "Git", icon: <SiGit className="w-8 h-8 text-[#F05032]" /> },
    { name: "GitHub", icon: <SiGithub className="w-8 h-8 text-black dark:text-white" /> },
    { name: "Docker", icon: <SiDocker className="w-8 h-8 text-[#2496ED]" /> },
    { name: "Cloudflare", icon: <SiCloudflare className="w-8 h-8 text-[#F38020]" /> },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-primary/5 -skew-y-12 -translate-y-1/2 pointer-events-none" />

      <div className="container px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display inline-block relative">
            {t("skills.title")}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </h2>
        </motion.div>

        {/* Marquee 1 */}
        <div className="relative flex overflow-hidden group mb-8 py-4">
          <div className="animate-marquee flex whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...skillsRow1, ...skillsRow1].map((skill, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-4 mx-6 glass p-6 rounded-2xl min-w-[160px] hover:scale-125 hover:shadow-[0_0_30px_rgba(133,71,226,0.6)] hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-pointer relative z-10 hover:z-50"
              >
                <div>{skill.icon}</div>
                <span className="font-medium text-sm text-zinc-600 dark:text-zinc-300">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee 2 (Reverse) */}
        <div className="relative flex overflow-hidden group py-4">
          <div className="animate-marquee-reverse flex whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...skillsRow2, ...skillsRow2].map((skill, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-4 mx-6 glass p-6 rounded-2xl min-w-[160px] hover:scale-125 hover:shadow-[0_0_30px_rgba(133,71,226,0.6)] hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-pointer relative z-10 hover:z-50"
              >
                <div>{skill.icon}</div>
                <span className="font-medium text-sm text-zinc-600 dark:text-zinc-300">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
