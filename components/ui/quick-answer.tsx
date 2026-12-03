/** Answer-first summary block: a short, self-contained answer placed directly under the H1. */
export function QuickAnswer({ children, label = "Quick answer" }: { children: React.ReactNode; label?: string }) {
  return (
    <aside aria-label={label} className="rounded-2xl border border-stone-200 bg-white p-5">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500">{label}</p>
      <p className="mt-2 text-base leading-relaxed text-stone-800">{children}</p>
    </aside>
  );
}
