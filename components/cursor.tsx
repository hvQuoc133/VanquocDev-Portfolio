"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Cursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[100] mix-blend-difference"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 0 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 1000,
          damping: 28,
          mass: 0.1,
        }}
      />
      
      {/* Rotating Shuriken / High-tech Crosshair */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 pointer-events-none z-[99] mix-blend-difference flex items-center justify-center text-primary"
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isHovering ? 1.5 : 1,
          rotate: isHovering ? 180 : 0,
        }}
        transition={{
          x: { type: "spring", stiffness: 500, damping: 28, mass: 0.5 },
          y: { type: "spring", stiffness: 500, damping: 28, mass: 0.5 },
          scale: { type: "spring", stiffness: 300, damping: 20 },
          rotate: { type: "spring", stiffness: 100, damping: 10 },
        }}
      >
        <motion.svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        >
          {/* Outer Ring */}
          <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity="0.5" />
          
          {/* Crosshairs */}
          <path d="M50 10 L50 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 70 L50 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 50 L30 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M70 50 L90 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          
          {/* Inner Accents */}
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <path d="M35 35 L42 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M65 65 L58 58" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M35 65 L42 58" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M65 35 L58 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>
      </motion.div>
    </>
  );
}
