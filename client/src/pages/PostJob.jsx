import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Plus, X, Briefcase } from "lucide-react";
import api from "../api/client.js";
import Spinner from "../components/Spinner.jsx";

const CATEGORIES = [
  "Web Development",
  "Mobile Development",
  "Design & Creative",
  "Writing",
  "Marketing",
  "Data Science",
  "DevOps",
  "Other",
];
const DURATIONS = [
  "Less than 1 month",
  "1-3 months",
  "3-6 months",
  "More than 6 months",
];

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Web Development",
    budget: "",
    budgetType: "fixed",
    experienceLevel: "intermediate",
    duration: "1-3 months",
  });
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addSkill = (e) => {
    e.preventDefault();
    const s = skillInput.trim();
    if (s && !skills.includes(s) && skills.length < 10) {
      setSkills([...skills, s]);
      setSkillInput("");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.description.trim().length < 30)
      return toast.error("Description should be at least 30 characters");
    setSubmitting(true);
    try {
      const { data } = await api.post("/jobs", {
        ...form,
        budget: Number(form.budget),
        skills,
      });
      toast.success("Job posted successfully! 🎉");
      navigate(`/jobs/${data._id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-app max-w-3xl py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-white shadow-soft">
            <Briefcase size={22} />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-ink-900">Post a job</h1>
            <p className="text-ink-500">Tell us what you need done.</p>
          </div>
        </div>

        <form onSubmit={submit} className="card space-y-6 p-7">
          <div>
            <label className="label">Job title</label>
            <input
              required
              value={form.title}
              onChange={set("title")}
              placeholder="e.g. Build a responsive React dashboard"
              className="input"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label">Category</label>
              <select value={form.category} onChange={set("category")} className="input">
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Duration</label>
              <select value={form.duration} onChange={set("duration")} className="input">
                {DURATIONS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              required
              rows={6}
              value={form.description}
              onChange={set("description")}
              placeholder="Describe the project, goals, deliverables and any requirements…"
              className="input resize-none"
            />
          </div>

          <div>
            <label className="label">Skills</label>
            <div className="flex gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSkill(e)}
                placeholder="Add a skill and press Enter"
                className="input"
              />
              <button onClick={addSkill} className="btn-outline btn-md shrink-0">
                <Plus size={16} /> Add
              </button>
            </div>
            {skills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="chip-brand">
                    {s}
                    <button type="button" onClick={() => setSkills(skills.filter((x) => x !== s))}>
                      <X size={13} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="label">Budget type</label>
              <select value={form.budgetType} onChange={set("budgetType")} className="input">
                <option value="fixed">Fixed price</option>
                <option value="hourly">Hourly</option>
              </select>
            </div>
            <div>
              <label className="label">
                Budget {form.budgetType === "hourly" ? "(per hour)" : "(total)"}
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">$</span>
                <input
                  type="number"
                  min="1"
                  required
                  value={form.budget}
                  onChange={set("budget")}
                  className="input pl-7"
                />
              </div>
            </div>
            <div>
              <label className="label">Experience level</label>
              <select value={form.experienceLevel} onChange={set("experienceLevel")} className="input">
                <option value="entry">Entry</option>
                <option value="intermediate">Intermediate</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-ink-100 pt-5">
            <button type="button" onClick={() => navigate(-1)} className="btn-ghost btn-md">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary btn-lg">
              {submitting ? <Spinner size={18} /> : null}
              {submitting ? "Posting…" : "Post job"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
