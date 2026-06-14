import { Link } from "react-router-dom";
import { Briefcase, Star, ShieldCheck, Zap } from "lucide-react";

const perks = [
  ["Verified clients & freelancers", ShieldCheck],
  ["Get hired in minutes", Zap],
  ["4.9/5 average rating", Star],
];

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Form side */}
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-extrabold text-ink-900">{title}</h1>
            <p className="mt-2 text-ink-500">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>

      {/* Brand side */}
      <div className="relative hidden overflow-hidden bg-ink-900 lg:block">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
        </div>
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
              <Briefcase size={18} />
            </span>
            <span className="font-display text-xl font-extrabold text-white">
              Work<span className="text-brand-400">Hub</span>
            </span>
          </Link>

          <div>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-white">
              Where great work
              <br /> happens.
            </h2>
            <p className="mt-4 max-w-sm text-ink-300">
              Join millions of clients and freelancers building the future of
              work together.
            </p>
            <ul className="mt-8 space-y-4">
              {perks.map(([text, Icon]) => (
                <li key={text} className="flex items-center gap-3 text-white">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
                    <Icon size={17} className="text-brand-400" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {["a", "b", "c", "d"].map((s) => (
                <img
                  key={s}
                  src={`https://i.pravatar.cc/80?u=auth${s}`}
                  className="h-9 w-9 rounded-full ring-2 ring-ink-900"
                  alt=""
                />
              ))}
            </div>
            <p className="text-sm text-ink-300">
              Join <span className="font-semibold text-white">12M+</span> people
              already on WorkHub
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
