type Props = {
  text: string;
};

export function SectionBadge({ text }: Props) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[color:var(--border)] text-[color:var(--teal-light)] text-xs font-display tracking-widest uppercase bg-black/20 backdrop-blur">
      {text}
    </span>
  );
}

