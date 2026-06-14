import { Link } from "react-router-dom";
import { Briefcase, Twitter, Github, Linkedin } from "lucide-react";

const columns = [
  {
    title: "For Clients",
    links: [
      ["How to hire", "/jobs"],
      ["Talent marketplace", "/talent"],
      ["Post a job", "/post-job"],
    ],
  },
  {
    title: "For Talent",
    links: [
      ["How to find work", "/jobs"],
      ["Browse jobs", "/jobs"],
      ["Create profile", "/register"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/"],
      ["Careers", "/"],
      ["Press", "/"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-100 bg-white">
      <div className="container-app grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
              <Briefcase size={18} />
            </span>
            <span className="font-display text-xl font-extrabold">
              Work<span className="text-brand-500">Hub</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-ink-500">
            The modern marketplace where great companies and the world's best
            freelancers come together.
          </p>
          <div className="mt-5 flex gap-2">
            {[Twitter, Github, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-500 transition hover:border-brand-300 hover:text-brand-600"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-ink-900">{col.title}</h4>
            <ul className="mt-4 space-y-3">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-ink-500 transition hover:text-brand-600"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-100">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-6 text-sm text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} WorkHub. Built with the MERN stack.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink-700">Privacy</a>
            <a href="#" className="hover:text-ink-700">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
