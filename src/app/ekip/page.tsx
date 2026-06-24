import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { FileText, User } from "lucide-react";
import { MANAGEMENT_TEAM } from "@/lib/data";

export const metadata = {
  title: "Ekip | Healphia",
  description:
    "Healphia yönetim kadrosu, akademisyenler ve mühendisler — CV ve profil dosyaları.",
};

function listTeamFiles(subdir: "akademisler" | "muhendisler"): string[] {
  const dir = path.join(process.cwd(), "public", "team", subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, "tr"));
}

function leadershipImageExists(imagePath: string) {
  const relative = imagePath.replace(/^\//, "");
  return fs.existsSync(path.join(process.cwd(), "public", relative));
}

function publicPath(subdir: "akademisler" | "muhendisler", filename: string) {
  return `/team/${subdir}/${encodeURIComponent(filename)}`;
}

function displayName(filename: string) {
  return filename.replace(/\.[^/.]+$/, "").replace(/_/g, " ");
}

function akademisyenLabel(filename: string): string {
  const raw = displayName(filename).trim().replace(/\s+/g, " ");
  if (/^doktorant\s+fikriye\s+bilge$/i.test(raw)) return "Dokt. Fikriye Bilge";
  if (/^furkan\s+canisli$/i.test(raw)) return "Dokt. Furkan Canisli";
  if (/^esra\s+ke[cç]eci$/i.test(raw)) return "Dokt. Esra Keçeci";
  return raw;
}

function isHasanBeyFile(filename: string) {
  const base = filename.replace(/\.[^/.]+$/, "").trim();
  return /^hasan\s*bey$/i.test(base);
}

function isMehmetVuralCv(filename: string) {
  const base = filename.replace(/\.[^/.]+$/, "").trim();
  return /mehmet\s*vural/i.test(base);
}

function isImage(name: string) {
  return /\.(jpe?g|png|webp|gif)$/i.test(name);
}

function isPdf(name: string) {
  return /\.pdf$/i.test(name);
}

function isDocx(name: string) {
  return /\.docx?$/i.test(name);
}

function ManagementCard({
  role,
  name,
  image,
}: {
  role: string;
  name: string;
  image: string;
}) {
  const hasImage = leadershipImageExists(image);

  return (
    <article className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-surface)]/80 shadow-[0_0_40px_-16px_rgba(2,128,144,0.2)]">
      <div className="relative aspect-[4/5] w-full bg-black/20">
        {hasImage ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 280px"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[color:var(--bg-elevated)]/60 text-[color:var(--text-dim)]">
            <User size={48} strokeWidth={1.25} aria-hidden />
            <span className="text-xs uppercase tracking-widest">Fotoğraf yakında</span>
          </div>
        )}
      </div>
      <div className="space-y-1 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[color:var(--teal-light)]">
          {role}
        </p>
        <p className="font-display text-sm font-semibold text-[color:var(--text-primary)]">
          {name}
        </p>
      </div>
    </article>
  );
}

export default function EkipPage() {
  const akademiFiles = listTeamFiles("akademisler").filter((f) => !isHasanBeyFile(f));
  const muhendisFiles = listTeamFiles("muhendisler").filter((f) => !isMehmetVuralCv(f));

  return (
    <div className="min-h-screen pb-20 pt-8">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <Link
          href="/#ekip"
          className="inline-flex text-sm text-[color:var(--teal-light)] underline-offset-4 hover:underline"
        >
          ← Ana sayfaya dön
        </Link>

        <header className="mt-8 border-b border-[color:var(--border)] pb-8">
          <p className="text-xs font-display uppercase tracking-[0.2em] text-[color:var(--text-dim)]">
            Healphia
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[color:var(--text-primary)] md:text-4xl">
            Ekip
          </h1>
        </header>

        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold text-[color:var(--text-primary)]">
            Yönetim
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MANAGEMENT_TEAM.map((member) => (
              <ManagementCard
                key={member.id}
                role={member.role}
                name={member.name}
                image={member.image}
              />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-xl font-semibold text-[color:var(--text-primary)]">
            Akademisyenler
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {akademiFiles.length === 0 ? (
              <p className="text-sm text-[color:var(--text-dim)]">
                Henüz dosya yok. `public/team/akademisler` klasörüne görselleri ekleyin.
              </p>
            ) : (
              akademiFiles.map((file) => {
                const href = publicPath("akademisler", file);
                const label = akademisyenLabel(file);
                if (isImage(file)) {
                  return (
                    <article
                      key={file}
                      className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-surface)]/80 shadow-[0_0_40px_-16px_rgba(2,128,144,0.2)]"
                    >
                      <div className="relative aspect-[4/5] w-full bg-black/20">
                        <Image
                          src={href}
                          alt={label}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 280px"
                        />
                      </div>
                      <div className="p-4">
                        <p className="font-display text-sm font-semibold text-[color:var(--text-primary)]">
                          {label}
                        </p>
                      </div>
                    </article>
                  );
                }
                return (
                  <article
                    key={file}
                    className="flex flex-col justify-between rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-surface)]/80 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="mt-0.5 shrink-0 text-[color:var(--teal-light)]" size={22} />
                      <div>
                        <p className="font-display text-sm font-semibold text-[color:var(--text-primary)]">
                          {label}
                        </p>
                        <p className="mt-1 text-xs text-[color:var(--text-dim)]">
                          {isDocx(file) ? "Word belgesi" : "Belge"}
                        </p>
                      </div>
                    </div>
                    <a
                      href={href}
                      download
                      className="mt-4 inline-flex w-fit rounded-full border border-[color:var(--border-hover)] px-4 py-2 text-xs font-medium text-[color:var(--mint)] hover:bg-[color:var(--mint)]/10"
                    >
                      İndir
                    </a>
                  </article>
                );
              })
            )}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-xl font-semibold text-[color:var(--text-primary)]">
            Mühendisler
          </h2>
          <p className="mt-1 text-sm text-[color:var(--text-muted)]">CV ve özgeçmiş dosyaları (PDF)</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {muhendisFiles.length === 0 ? (
              <li className="text-sm text-[color:var(--text-dim)]">
                Henüz dosya yok. `public/team/muhendisler` klasörüne PDF ekleyin.
              </li>
            ) : (
              muhendisFiles.map((file) => {
                const href = publicPath("muhendisler", file);
                const label = displayName(file);
                return (
                  <li key={file}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-surface)]/80 px-4 py-4 transition-colors hover:border-[color:var(--border-hover)] hover:bg-[color:var(--bg-elevated)]/40"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <FileText className="shrink-0 text-[color:var(--teal-light)]" size={20} />
                        <span className="truncate font-display text-sm font-medium text-[color:var(--text-primary)]">
                          {label}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-medium text-[color:var(--mint)]">
                        {isPdf(file) ? "PDF aç" : "Aç"}
                      </span>
                    </a>
                  </li>
                );
              })
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
