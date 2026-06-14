import { SearchX } from "lucide-react";

export default function EmptyState({
  icon: Icon = SearchX,
  title = "Nothing here yet",
  subtitle,
  action,
}) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-50 text-ink-400">
        <Icon size={26} />
      </span>
      <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{title}</h3>
      {subtitle && <p className="mt-1 max-w-sm text-sm text-ink-500">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
