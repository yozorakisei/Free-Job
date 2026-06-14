import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Users, ArrowUpRight } from "lucide-react";
import { budgetLabel, timeAgo } from "../lib/format.js";

export default function JobCard({ job, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link
        to={`/jobs/${job._id}`}
        className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="chip-brand">{job.category}</span>
            <p className="mt-1 text-xs text-ink-400">
              Posted {timeAgo(job.createdAt)}
            </p>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-400 transition group-hover:bg-brand-500 group-hover:text-white">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <h3 className="mt-4 line-clamp-2 font-display text-lg font-bold text-ink-900 transition group-hover:text-brand-700">
          {job.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-500">
          {job.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {job.skills?.slice(0, 4).map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
          {job.skills?.length > 4 && (
            <span className="chip">+{job.skills.length - 4}</span>
          )}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-ink-100 pt-4">
          <div>
            <p className="font-display text-lg font-extrabold text-ink-900">
              {budgetLabel(job)}
            </p>
            <p className="text-xs capitalize text-ink-400">
              {job.experienceLevel} level
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 text-xs text-ink-500">
            {job.client?.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} /> {job.client.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Users size={13} /> {job.proposalsCount || 0} proposals
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function JobCardSkeleton() {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-6">
      <div className="skeleton h-5 w-24 rounded-full" />
      <div className="skeleton mt-4 h-6 w-3/4" />
      <div className="skeleton mt-2 h-4 w-full" />
      <div className="skeleton mt-2 h-4 w-2/3" />
      <div className="mt-4 flex gap-2">
        <div className="skeleton h-6 w-16 rounded-full" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
      <div className="mt-5 border-t border-ink-100 pt-4">
        <div className="skeleton h-6 w-28" />
      </div>
    </div>
  );
}
