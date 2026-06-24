"use client";

import { motion, useReducedMotion } from "framer-motion";

export function TechBackground() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070b16]"
    >
      <div className="tech-grid absolute inset-0" />

      <div className="tech-dots absolute inset-0 opacity-60" />

      {!reduce && (
        <>
          <motion.div
            className="absolute -left-[20%] top-[12%] h-[min(55vh,480px)] w-[min(55vh,480px)] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,transparent_68%)] blur-3xl"
            animate={{ x: [0, 36, 0], y: [0, 24, 0] }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-[15%] top-[38%] h-[min(50vh,420px)] w-[min(50vh,420px)] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,transparent_70%)] blur-3xl"
            animate={{ x: [0, -28, 0], y: [0, -20, 0] }}
            transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.div
            className="absolute bottom-[8%] left-[30%] h-[min(40vh,320px)] w-[min(40vh,320px)] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.12)_0%,transparent_72%)] blur-3xl"
            animate={{ x: [0, 20, 0], y: [0, -16, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          />
        </>
      )}

      {!reduce && <div className="tech-scan absolute inset-0" />}

      <div className="absolute inset-0 bg-gradient-to-b from-[#070b16]/30 via-transparent to-[#070b16]/50" />
    </motion.div>
  );
}
