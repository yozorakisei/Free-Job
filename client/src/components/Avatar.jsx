import { initials } from "../lib/format.js";

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
};

export default function Avatar({ src, name, size = "md", className = "" }) {
  const cls = `${sizes[size]} ${className} shrink-0 rounded-full object-cover ring-2 ring-white shadow-soft`;
  if (src) return <img src={src} alt={name} className={cls} />;
  return (
    <div
      className={`${sizes[size]} ${className} grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-semibold text-white ring-2 ring-white shadow-soft`}
    >
      {initials(name)}
    </div>
  );
}
