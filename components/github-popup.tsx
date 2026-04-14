"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./language-provider";
import { X, ShieldAlert } from "lucide-react";

interface GithubPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GithubPopup({ isOpen, onClose }: GithubPopupProps) {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-40%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-40%" }}
            className="fixed top-1/2 left-1/2 z-50 w-full max-w-md p-6 glass rounded-3xl shadow-2xl border border-white/10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 text-zinc-500" />
            </button>
            
            <div className="flex flex-col items-center text-center gap-4 pt-4">
              <div className="w-16 h-16 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center mb-2">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-zinc-900 dark:text-white">
                {t("github.popup.title")}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("github.popup.desc")}
              </p>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-hover transition-colors"
              >
                {t("github.popup.close")}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
