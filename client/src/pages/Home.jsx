import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Star,
  ShieldCheck,
  Zap,
  Wallet,
  ArrowRight,
  Code2,
  Palette,
  Smartphone,
  PenTool,
  Megaphone,
  LineChart,
  Server,
  Sparkles,
} from "lucide-react";
import api from "../api/client.js";
import JobCard, { JobCardSkeleton } from "../components/JobCard.jsx";

const categories = [
  { name: "Web Development", icon: Code2 },
  { name: "Design & Creative", icon: Palette },
  { name: "Mobile Development", icon: Smartphone },
  { name: "Writing", icon: PenTool },
  { name: "Marketing", icon: Megaphone },
  { name: "Data Science", icon: LineChart },
  { name: "DevOps", icon: Server },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Verified talent",
    text: "Every freelancer is vetted and rated by real clients, so you hire with confidence.",
  },
  {
    icon: Zap,
    title: "Hire in minutes",
    text: "Post a job and start receiving quality proposals within the hour.",
  },
  {
    icon: Wallet,
    title: "Secure payments",
    text: "Funds are protected in escrow and only released when you're happy.",
  },
];

const stats = [
  ["12M+", "Freelancers"],
  ["$2.4B", "Paid out"],
  ["98%", "Satisfaction"],
  ["190+", "Countries"],
];

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/jobs", { params: { limit: 6 } })
      .then(({ data }) => setJobs(data.jobs))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(q)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl" />
        </div>

        <div className="container-app grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
              <Sparkles size={15} /> #1 marketplace for freelance talent
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl">
              Hire the best,{" "}
              <span className="relative whitespace-nowrap text-brand-500">
                build the future
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 9c60-6 230-9 296-3"
                    stroke="#14a800"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-500">
              Connect with world-class freelancers or find your next great
              project. WorkHub makes hiring and getting hired effortless.
            </p>

            <form
              onSubmit={search}
              className="mt-8 flex max-w-lg items-center gap-2 rounded-2xl border border-ink-100 bg-white p-2 shadow-card"
            >
              <div className="flex flex-1 items-center gap-2 pl-3">
                <Search size={20} className="text-ink-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Try 'React developer' or 'logo design'"
                  className="w-full bg-transparent py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary btn-md">
                Search
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-500">
              <span className="flex items-center gap-1.5">
                <Star size={15} className="fill-amber-400 text-amber-400" />
                4.9/5 from 50k+ reviews
              </span>
              <span>Trusted by teams at startups & Fortune 500s</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-lift">
              <div className="flex items-center justify-between">
                <p className="font-display font-bold text-ink-900">Top match for you</p>
                <span className="chip-brand">98% match</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/120?u=hero"
                  alt=""
                  className="h-14 w-14 rounded-full ring-2 ring-white shadow-soft"
                />
                <div>
                  <p className="font-semibold text-ink-900">Maya Patel</p>
                  <p className="text-sm text-ink-500">Senior Full-Stack Developer</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["React", "Node.js", "MongoDB", "AWS"].map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-4">
                <div className="flex items-center gap-1">
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold">5.0</span>
                  <span className="text-sm text-ink-400">(47)</span>
                </div>
                <p className="font-display font-bold text-ink-900">$65/hr</p>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-ink-100 bg-white p-4 shadow-lift sm:block"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Wallet size={18} />
                </span>
                <div>
                  <p className="text-xs text-ink-400">Released today</p>
                  <p className="font-display font-bold text-ink-900">$4,300.00</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-ink-100 bg-white">
        <div className="container-app grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-ink-900">{value}</p>
              <p className="mt-1 text-sm text-ink-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-app py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink-900">
              Browse by category
            </h2>
            <p className="mt-2 text-ink-500">Find the talent you need across every field.</p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
          {categories.map(({ name, icon: Icon }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              <Link
                to={`/jobs?category=${encodeURIComponent(name)}`}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-5 text-center shadow-soft transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon size={22} />
                </span>
                <span className="text-sm font-semibold text-ink-800">{name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="container-app">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
              Everything you need to get work done
            </h2>
            <p className="mt-3 text-ink-500">
              A platform built for trust, speed and results.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-2xl border border-ink-100 bg-ink-50/50 p-7 transition hover:shadow-card"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500 text-white shadow-soft">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest jobs */}
      <section className="container-app py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink-900">
              Latest opportunities
            </h2>
            <p className="mt-2 text-ink-500">Fresh projects posted by real clients.</p>
          </div>
          <Link to="/jobs" className="btn-outline btn-md hidden sm:inline-flex">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)
            : jobs.map((job, i) => <JobCard key={job._id} job={job} index={i} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="container-app pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-16 text-center shadow-lift sm:px-16">
          <div className="pointer-events-none absolute inset-0 -z-0 opacity-30">
            <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl" />
            <div className="absolute -bottom-16 left-10 h-72 w-72 rounded-full bg-emerald-400/30 blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl">
              Ready to start? Join WorkHub today.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-ink-300">
              Whether you're hiring or looking for work, your next big thing
              starts here.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/register" className="btn-primary btn-lg">
                Get started — it's free
              </Link>
              <Link
                to="/jobs"
                className="btn-lg border border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                Browse jobs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
