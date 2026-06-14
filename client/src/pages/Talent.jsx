import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Users } from "lucide-react";
import api from "../api/client.js";
import Avatar from "../components/Avatar.jsx";
import Stars from "../components/Stars.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { money } from "../lib/format.js";

export default function Talent() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = (q = "") => {
    setLoading(true);
    api
      .get("/users/freelancers", { params: { search: q, limit: 24 } })
      .then(({ data }) => setList(data))
      .catch(() => setList([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(), []);

  return (
    <div className="container-app py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
          Browse top talent
        </h1>
        <p className="mt-2 text-ink-500">
          Discover skilled freelancers ready to bring your project to life.
        </p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          load(search);
        }}
        className="mb-8 flex max-w-xl gap-2"
      >
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
          <Search size={18} className="text-ink-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, title or skill"
            className="w-full bg-transparent py-3 text-sm focus:outline-none"
          />
        </div>
        <button className="btn-primary btn-md">Search</button>
      </form>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card p-6">
              <div className="flex items-center gap-3">
                <div className="skeleton h-16 w-16 rounded-full" />
                <div className="flex-1">
                  <div className="skeleton h-5 w-32" />
                  <div className="skeleton mt-2 h-4 w-24" />
                </div>
              </div>
              <div className="skeleton mt-4 h-4 w-full" />
            </div>
          ))}
        </div>
      ) : list.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No talent found"
          subtitle="Try a different search term."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((f, i) => (
            <motion.div
              key={f._id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
            >
              <Link
                to={`/users/${f._id}`}
                className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <div className="flex items-center gap-3">
                  <Avatar src={f.avatar} name={f.name} size="lg" />
                  <div className="min-w-0">
                    <p className="truncate font-display font-bold text-ink-900 group-hover:text-brand-700">
                      {f.name}
                    </p>
                    <p className="truncate text-sm text-ink-500">{f.title || "Freelancer"}</p>
                  </div>
                </div>

                {f.bio && (
                  <p className="mt-4 line-clamp-2 flex-1 text-sm text-ink-500">{f.bio}</p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {f.skills?.slice(0, 3).map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4">
                  <Stars value={f.rating} count={f.reviewsCount} />
                  {f.hourlyRate > 0 && (
                    <p className="font-display font-bold text-ink-900">
                      {money(f.hourlyRate)}/hr
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
