import { Star } from "lucide-react";

export default function Stars({ value = 0, count, size = 14 }) {
  return (
    <div className="flex items-center gap-1">
      <Star size={size} className="fill-amber-400 text-amber-400" />
      <span className="text-sm font-semibold text-ink-800">
        {value ? value.toFixed(1) : "New"}
      </span>
      {count != null && (
        <span className="text-sm text-ink-400">({count})</span>
      )}
    </div>
  );
}
