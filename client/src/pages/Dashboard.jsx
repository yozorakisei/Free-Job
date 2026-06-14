import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Briefcase,
  Users,
  FileText,
  Plus,
  Trash2,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
} from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Avatar from "../components/Avatar.jsx";
import Stars from "../components/Stars.jsx";
import Spinner from "../components/Spinner.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { money, budgetLabel, timeAgo } from "../lib/format.js";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  accepted: "bg-brand-50 text-brand-700",
  rejected: "bg-red-50 text-red-600",
  open: "bg-brand-50 text-brand-700",
  in_progress: "bg-amber-50 text-amber-700",
  closed: "bg-ink-100 text-ink-600",
};

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="container-app py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-ink-900">
          Welcome back, {user.name.split(" ")[0]} 👋
        </h1>
        <p className="mt-2 text-ink-500">
          {user.role === "client"
            ? "Manage your job postings and review proposals."
            : "Track the proposals you've submitted."}
        </p>
      </header>
      {user.role === "client" ? <ClientDashboard /> : <FreelancerDashboard />}
    </div>
  );
}

/* ---------------- Client ---------------- */
function ClientDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/jobs/mine/posted")
      .then(({ data }) => setJobs(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const removeJob = async (id) => {
    if (!confirm("Delete this job and all its proposals?")) return;
    try {
      await api.delete(`/jobs/${id}`);
      setJobs((j) => j.filter((x) => x._id !== id));
      toast.success("Job deleted");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const totalProposals = jobs.reduce((s, j) => s + (j.proposalsCount || 0), 0);
  const openJobs = jobs.filter((j) => j.status === "open").length;

  if (loading) return <CenterSpinner />;

  return (
    <>
      <StatRow
        stats={[
          { icon: Briefcase, label: "Jobs posted", value: jobs.length },
          { icon: Clock, label: "Open jobs", value: openJobs },
          { icon: FileText, label: "Total proposals", value: totalProposals },
        ]}
      />

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-ink-900">Your job postings</h2>
        <Link to="/post-job" className="btn-primary btn-md">
          <Plus size={16} /> Post a job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            icon={Briefcase}
            title="No jobs yet"
            subtitle="Post your first job to start receiving proposals from talented freelancers."
            action={
              <Link to="/post-job" className="btn-primary btn-md">
                <Plus size={16} /> Post a job
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {jobs.map((job) => (
            <ClientJobRow key={job._id} job={job} onDelete={() => removeJob(job._id)} />
          ))}
        </div>
      )}
    </>
  );
}

function ClientJobRow({ job, onDelete }) {
  const [open, setOpen] = useState(false);
  const [proposals, setProposals] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && proposals === null) {
      setLoading(true);
      try {
        const { data } = await api.get(`/jobs/${job._id}/proposals`);
        setProposals(data);
      } catch (err) {
        toast.error(err.message);
        setProposals([]);
      } finally {
        setLoading(false);
      }
    }
  };

  const act = async (proposalId, status) => {
    try {
      await api.put(`/proposals/${proposalId}/status`, { status });
      setProposals((ps) =>
        ps.map((p) =>
          p._id === proposalId
            ? { ...p, status }
            : status === "accepted"
            ? { ...p, status: "rejected" }
            : p
        )
      );
      toast.success(status === "accepted" ? "Proposal accepted 🎉" : "Proposal rejected");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Link
              to={`/jobs/${job._id}`}
              className="truncate font-display font-bold text-ink-900 hover:text-brand-700"
            >
              {job.title}
            </Link>
            <span className={`chip capitalize ${statusStyles[job.status]}`}>
              {job.status.replace("_", " ")}
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-400">
            {budgetLabel(job)} · Posted {timeAgo(job.createdAt)}
          </p>
        </div>

        <button onClick={toggle} className="btn-outline btn-sm">
          <FileText size={15} /> {job.proposalsCount || 0} proposals
          <ChevronDown
            size={15}
            className={`transition ${open ? "rotate-180" : ""}`}
          />
        </button>
        <button
          onClick={onDelete}
          className="grid h-9 w-9 place-items-center rounded-lg border border-ink-200 text-ink-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-ink-100 bg-ink-50/50"
          >
            <div className="p-5">
              {loading ? (
                <div className="grid place-items-center py-8">
                  <Spinner />
                </div>
              ) : proposals?.length === 0 ? (
                <p className="py-6 text-center text-sm text-ink-400">
                  No proposals yet for this job.
                </p>
              ) : (
                <div className="space-y-3">
                  {proposals?.map((p) => (
                    <div key={p._id} className="rounded-2xl border border-ink-100 bg-white p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <Link
                          to={`/users/${p.freelancer._id}`}
                          className="flex items-center gap-3"
                        >
                          <Avatar src={p.freelancer.avatar} name={p.freelancer.name} size="md" />
                          <div>
                            <p className="font-semibold text-ink-900">{p.freelancer.name}</p>
                            <p className="text-sm text-ink-500">{p.freelancer.title}</p>
                          </div>
                        </Link>
                        <div className="text-right">
                          <p className="font-display font-bold text-ink-900">
                            {money(p.bidAmount)}
                          </p>
                          <p className="text-xs text-ink-400">in {p.estimatedDays} days</p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-ink-600">
                        {p.coverLetter}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <Stars value={p.freelancer.rating} count={p.freelancer.reviewsCount} />
                        {p.status === "pending" ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => act(p._id, "rejected")}
                              className="btn-outline btn-sm"
                            >
                              <XCircle size={15} /> Decline
                            </button>
                            <button
                              onClick={() => act(p._id, "accepted")}
                              className="btn-primary btn-sm"
                            >
                              <CheckCircle2 size={15} /> Accept
                            </button>
                          </div>
                        ) : (
                          <span className={`chip capitalize ${statusStyles[p.status]}`}>
                            {p.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Freelancer ---------------- */
function FreelancerDashboard() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/proposals/mine")
      .then(({ data }) => setProposals(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CenterSpinner />;

  const accepted = proposals.filter((p) => p.status === "accepted").length;
  const pending = proposals.filter((p) => p.status === "pending").length;

  return (
    <>
      <StatRow
        stats={[
          { icon: FileText, label: "Proposals sent", value: proposals.length },
          { icon: Clock, label: "Pending", value: pending },
          { icon: CheckCircle2, label: "Accepted", value: accepted },
        ]}
      />

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-ink-900">Your proposals</h2>
        <Link to="/jobs" className="btn-primary btn-md">
          <Briefcase size={16} /> Find work
        </Link>
      </div>

      {proposals.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            icon={FileText}
            title="No proposals yet"
            subtitle="Browse open jobs and submit your first proposal to get started."
            action={
              <Link to="/jobs" className="btn-primary btn-md">
                Browse jobs
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {proposals.map((p) => (
            <div key={p._id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  {p.job ? (
                    <Link
                      to={`/jobs/${p.job._id}`}
                      className="font-display font-bold text-ink-900 hover:text-brand-700"
                    >
                      {p.job.title}
                    </Link>
                  ) : (
                    <span className="font-display font-bold text-ink-400">Job removed</span>
                  )}
                  <p className="mt-1 text-sm text-ink-400">
                    Applied {timeAgo(p.createdAt)}
                    {p.job && ` · ${p.job.category}`}
                  </p>
                </div>
                <span className={`chip capitalize ${statusStyles[p.status]}`}>
                  {p.status}
                </span>
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-ink-600">{p.coverLetter}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-ink-100 pt-4 text-sm text-ink-600">
                <span className="inline-flex items-center gap-1.5">
                  <DollarSign size={15} className="text-ink-400" /> Your bid:{" "}
                  <span className="font-semibold text-ink-900">{money(p.bidAmount)}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} className="text-ink-400" /> {p.estimatedDays} days
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------------- shared ---------------- */
function StatRow({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map(({ icon: Icon, label, value }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.08 }}
          className="card flex items-center gap-4 p-5"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <Icon size={22} />
          </span>
          <div>
            <p className="font-display text-2xl font-extrabold text-ink-900">{value}</p>
            <p className="text-sm text-ink-500">{label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function CenterSpinner() {
  return (
    <div className="grid place-items-center py-24">
      <Spinner />
    </div>
  );
}
