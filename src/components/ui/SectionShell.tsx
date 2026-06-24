import type { PropsWithChildren, ReactNode } from "react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { cn } from "@/lib/utils";

function a11yHeadingLabel(title: ReactNode | undefined, badge: string): string {
  if (typeof title === "string" || typeof title === "number") return String(title);
  return badge;
}

type Props = PropsWithChildren<{
  id: string;
  badge: string;
  /** Görünür başlık kaldırıldı; yalnızca ekran okuyucular için kullanılır */
  title?: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}>;

export function SectionShell({ id, badge, title, subtitle, className, children }: Props) {
  const a11y = a11yHeadingLabel(title, badge);
  return (
    <section id={id} className={cn(className)}>
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 md:px-6">
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <SectionBadge text={badge} />
          <h2 className="sr-only">{a11y}</h2>
          {subtitle ? (
            <p className="max-w-2xl text-[color:var(--text-muted)]">{subtitle}</p>
          ) : null}
        </div>
        <div className="mt-10 w-full">{children}</div>
      </div>
    </section>
  );
}

