"use client";

import { cn } from "@/lib/utils";

type Row = {
  feature: string;
  values: readonly string[];
};

type Props = {
  headers: readonly string[];
  rows: readonly Row[];
  className?: string;
};

function IconCell({ v }: { v: string }) {
  const color =
    v === "✓"
      ? "text-[color:var(--green)]"
      : v === "✗"
        ? "text-[color:var(--red)]"
        : v === "★"
          ? "text-[color:var(--mint)]"
          : "text-[color:var(--amber)]";
  return <span className={cn("font-display", color)}>{v}</span>;
}

export function ComparisonTable({ headers, rows, className }: Props) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr className="text-left">
            {headers.map((h, idx) => (
              <th
                key={h}
                className={cn(
                  "px-4 py-3 border-b border-[color:var(--border)] text-[color:var(--text-muted)] font-body font-medium",
                  idx === headers.length - 1 &&
                    "text-[color:var(--mint)] font-display",
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.feature} className="hover:bg-black/10">
              <td className="px-4 py-3 border-b border-[color:var(--border)] text-[color:var(--text-primary)]">
                {r.feature}
              </td>
              {r.values.map((v, i) => (
                <td
                  key={`${r.feature}-${i}`}
                  className={cn(
                    "px-4 py-3 border-b border-[color:var(--border)]",
                    i === r.values.length - 1 &&
                      "bg-[color:var(--mint)]/5",
                  )}
                >
                  <IconCell v={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

