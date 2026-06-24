"use client";

import { motion } from "framer-motion";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: "easeOut" as const, delay },
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <motion.div
          className="flex max-w-xl flex-col justify-center"
          {...fadeUp(0.1)}
        >
          <h1 className="font-serif text-5xl font-normal lowercase leading-none tracking-tight sm:text-6xl md:text-7xl">
            <span className="bg-gradient-to-r from-[#c4b5fd] via-[#a78bfa] to-[#67e8f9] bg-clip-text text-transparent">
              healphia
            </span>
          </h1>

          <p className="mt-5 font-body text-lg font-medium leading-snug text-white sm:text-xl md:text-[1.35rem]">
            Psikoterapi için Klinik Karar Destek Platformu
          </p>

          <div className="mt-8 flex flex-col gap-1.5 font-body text-sm text-[color:var(--text-muted)] sm:text-base">
            <a
              href="https://healphia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit transition-colors hover:text-[color:var(--text-primary)]"
            >
              healphia.com
            </a>
            <a
              href="mailto:info@healphia.com"
              className="w-fit transition-colors hover:text-[color:var(--text-primary)]"
            >
              info@healphia.com
            </a>
            <span className="text-[color:var(--text-dim)]">2026</span>
          </div>

          <p className="mt-10 font-body text-sm font-medium tracking-wide text-[color:var(--teal-light)] sm:text-base">
            Kurucu : Hasan Demiroğlu
          </p>
        </motion.div>
      </div>
    </section>
  );
}
