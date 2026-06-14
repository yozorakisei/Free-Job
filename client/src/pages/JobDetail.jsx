import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  MapPin,
  Clock,
  Users,
  Briefcase,
  CheckCircle2,
  ArrowLeft,
  Send,
  X,
} from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Avatar from "../components/Avatar.jsx";
import Stars from "../components/Stars.jsx";
import Spinner from "../components/Spinner.jsx";
import { budgetLabel, money, timeAgo } from "../lib/format.js";

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/jobs/${id}`)
      .then(({ data }) => setJob(data))
      .catch(() => setJob(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Spinner />
      </div>
    );

  if (!job)
    return (
      <div className="container-app py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Job not found</h1>
        <Link to="/jobs" className="btn-primary btn-md mt-6">Browse jobs</Link>
      </div>
    );

  const isOwner = user && user._id === job.client?._id;
  const canApply = user?.role === "freelancer" && job.status === "open" && !isOwner;

  const handleApplyClick = () => {
    if (!user) {
      toast("Please log in to apply", { icon: "🔒" });
      return navigate("/login", { state: { from: { pathname: `/jobs/${id}` } } });
    }
    if (user.role !== "freelancer")
      return toast.error("Only freelancers can submit proposals");
    setModalOpen(true);
  };

  return (
    <div className="container-app py-8">
      <Link
        to="/jobs"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition hover:text-ink-900"
      >
        <ArrowLeft size={16} /> Back to jobs
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Main */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="card p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip-brand">{job.category}</span>
              <span
                className={`chip capitalize ${
                  job.status === "open"
                    ? "bg-brand-50 text-brand-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {job.status.replace("_", " ")}
              </span>
              <span className="text-sm text-ink-400">Posted {timeAgo(job.createdAt)}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink-900">
              {job.title}
            </h1>

            <div className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-ink-50 p-5 sm:grid-cols-4">
              <Stat label="Budget" value={budgetLabel(job)} />
              <Stat label="Experience" value={job.experienceLevel} capitalize />
              <Stat label="Duration" value={job.duration} />
              <Stat label="Proposals" value={String(job.proposalsCount || 0)} />
            </div>

            <section className="mt-7">
              <h2 className="font-display text-lg font-bold text-ink-900">Project description</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-600">
                {job.description}
              </p>
            </section>

            {job.skills?.length > 0 && (
              <section className="mt-7">
                <h2 className="font-display text-lg font-bold text-ink-900">Skills required</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="card sticky top-20 p-6"
          >
            <p className="font-display text-2xl font-extrabold text-ink-900">
              {budgetLabel(job)}
            </p>
            <p className="text-sm text-ink-400">
              {job.budgetType === "hourly" ? "Hourly rate" : "Fixed price"}
            </p>

            {isOwner ? (
              <Link to="/dashboard" className="btn-outline btn-lg mt-5 w-full">
                Manage proposals
              </Link>
            ) : job.status !== "open" ? (
              <button disabled className="btn-outline btn-lg mt-5 w-full">
                No longer accepting proposals
              </button>
            ) : (
              <button onClick={handleApplyClick} className="btn-primary btn-lg mt-5 w-full">
                <Send size={17} /> Submit a proposal
              </button>
            )}

            <ul className="mt-5 space-y-2.5 border-t border-ink-100 pt-5 text-sm text-ink-600">
              {[
                "Free to apply",
                "Secure escrow payments",
                "Direct client communication",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-500" /> {t}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Client card */}
          {job.client && (
            <div className="card p-6">
              <p className="text-sm font-semibold text-ink-400">About the client</p>
              <Link
                to={`/users/${job.client._id}`}
                className="mt-3 flex items-center gap-3 transition hover:opacity-80"
              >
                <Avatar src={job.client.avatar} name={job.client.name} size="lg" />
                <div>
                  <p className="font-display font-bold text-ink-900">{job.client.name}</p>
                  {job.client.location && (
                    <p className="flex items-center gap-1 text-sm text-ink-500">
                      <MapPin size={13} /> {job.client.location}
                    </p>
                  )}
                </div>
              </Link>
              <div className="mt-4 border-t border-ink-100 pt-4">
                <Stars value={job.client.rating} count={job.client.reviewsCount} />
                {job.client.createdAt && (
                  <p className="mt-2 text-sm text-ink-400">
                    Member since{" "}
                    {new Date(job.client.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <ProposalModal
            job={job}
            onClose={() => setModalOpen(false)}
            onSuccess={() => {
              setModalOpen(false);
              setJob((j) => ({ ...j, proposalsCount: (j.proposalsCount || 0) + 1 }));
              toast.success("Proposal submitted! 🎉");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Stat({ label, value, capitalize }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-ink-400">{label}</p>
      <p className={`mt-1 font-display font-bold text-ink-900 ${capitalize ? "capitalize" : ""}`}>
        {value}
      </p>
    </div>
  );
}

function ProposalModal({ job, onClose, onSuccess }) {
  const [form, setForm] = useState({
    coverLetter: "",
    bidAmount: job.budget,
    estimatedDays: 14,
  });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.coverLetter.trim().length < 30)
      return toast.error("Cover letter should be at least 30 characters");
    setSubmitting(true);
    try {
      await api.post("/proposals", {
        job: job._id,
        coverLetter: form.coverLetter,
        bidAmount: Number(form.bidAmount),
        estimatedDays: Number(form.estimatedDays),
      });
      onSuccess();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-7 shadow-lift"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-ink-400 hover:text-ink-700"
        >
          <X size={20} />
        </button>
        <h2 className="font-display text-xl font-bold text-ink-900">Submit a proposal</h2>
        <p className="mt-1 text-sm text-ink-500">for “{job.title}”</p>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">
                Your bid ({job.budgetType === "hourly" ? "per hour" : "total"})
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">$</span>
                <input
                  type="number"
                  min="1"
                  required
                  value={form.bidAmount}
                  onChange={(e) => setForm({ ...form, bidAmount: e.target.value })}
                  className="input pl-7"
                />
              </div>
            </div>
            <div>
              <label className="label">Delivery (days)</label>
              <input
                type="number"
                min="1"
                required
                value={form.estimatedDays}
                onChange={(e) => setForm({ ...form, estimatedDays: e.target.value })}
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="label">Cover letter</label>
            <textarea
              rows={5}
              required
              value={form.coverLetter}
              onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
              placeholder="Introduce yourself and explain why you're a great fit for this project…"
              className="input resize-none"
            />
            <p className="mt-1 text-xs text-ink-400">
              {form.coverLetter.length} characters
            </p>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost btn-md">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary btn-md">
              {submitting ? <Spinner size={18} /> : <Send size={16} />}
              {submitting ? "Sending…" : "Send proposal"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
