import Image from "next/image";

export function Footer() {
  return (
    <footer
      id="iletisim"
      className="relative overflow-hidden border-t border-[color:var(--border)]/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 0% 0%, rgba(59,130,246,0.12), transparent 55%), radial-gradient(ellipse 50% 40% at 100% 100%, rgba(124,58,237,0.08), transparent 50%)",
        }}
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center md:px-6 md:py-20">
        <a
          href="https://healphia.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-display text-3xl font-bold tracking-tight text-[color:var(--text-primary)] transition-colors hover:text-[color:var(--teal-light)] md:text-4xl"
        >
          healphia.com
        </a>

        <a
          href="mailto:info@healphia.com"
          className="mt-4 text-sm text-[color:var(--text-muted)] transition-colors hover:text-[color:var(--text-primary)] md:text-base"
        >
          info@healphia.com
        </a>

        <p className="mt-2 text-xs text-[color:var(--text-dim)] md:text-sm">Based in Istanbul</p>

        <div className="mt-6">
          <Image
            src="/turk-bayragi.png"
            alt="Türkiye"
            width={56}
            height={56}
            className="h-14 w-14 rounded-full object-cover shadow-[0_0_24px_rgba(227,10,23,0.35)]"
          />
        </div>

        <p className="mt-8 max-w-xl text-[9px] font-medium uppercase leading-relaxed tracking-[0.12em] text-[color:var(--text-dim)] md:text-[10px]">
          Ziya Gökalp Mah. Süleyman Demirel Blv. The Office No: 7 E İç Kapı No: 136 Başakşehir / İstanbul
        </p>
      </div>
    </footer>
  );
}
