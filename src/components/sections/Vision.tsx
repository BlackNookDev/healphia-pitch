"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Vision() {
  return (
    <section
      id="vision"
      className="border-t border-[color:var(--border)]/40"
    >
      <motion.div
        className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-16 text-center md:px-6 md:py-20"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border-hover)] bg-[color:var(--bg-elevated)]/50 px-3 py-1 text-xs font-display uppercase tracking-widest text-[color:var(--mint)]">
          Vision
        </span>

        <p className="mt-6 max-w-2xl text-sm font-extralight leading-relaxed tracking-wide text-[color:var(--text-primary)] md:text-base lg:text-lg">
          Healphia, psikoterapi sürecinde seans özetini, vaka formülasyonunu ve
          danışan takibini yapay zeka destekli araçlarla kolaylaştıran bir platformdur.
        </p>

        <ScrollReveal className="mt-8 w-full max-w-md">
          <a
            href="https://healphia.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-elevated)]/70 px-5 py-5 text-center shadow-[0_0_0_1px_rgba(59,130,246,0.08)] backdrop-blur-md transition-colors hover:border-[color:var(--border-hover)] hover:bg-[color:var(--bg-elevated)]/85"
          >
            <motion.div className="text-xs uppercase tracking-widest text-[color:var(--text-dim)]">
              MVP
            </motion.div>
            <div className="mt-1 font-display font-semibold text-[color:var(--text-primary)]">
              Ürün demosunu görüntüle
            </div>
            <div className="mt-1 text-sm text-[color:var(--text-muted)]">
              Tıkla ve canlı MVP sayfasına git
            </div>
            <div className="mt-3 font-display text-[color:var(--mint)] transition-transform group-hover:-translate-y-0.5">
              ↗
            </div>
          </a>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
