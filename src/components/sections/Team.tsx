"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionShell } from "@/components/ui/SectionShell";

export function Team() {
  return (
    <SectionShell
      id="ekip"
      badge="EKİP"
      title="Ekip"
    >
      <ScrollReveal>
        <div className="flex justify-center py-2">
          <Link
            href="/ekip"
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--mint)] px-8 py-3 text-sm font-display font-semibold text-black shadow-[0_0_0_1px_rgba(2,195,154,0.2),0_0_28px_rgba(2,195,154,0.18)] transition-transform hover:scale-[1.02]"
          >
            Ekibi görüntüle
          </Link>
        </div>
      </ScrollReveal>
    </SectionShell>
  );
}
