import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { MapPin, Pencil, X, Plus, Briefcase, Calendar } from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import Avatar from "../components/Avatar.jsx";
import Stars from "../components/Stars.jsx";
import Spinner from "../components/Spinner.jsx";
import { money } from "../lib/format.js";

export default function Profile() {
  const { id } = useParams();
  const { user: me, updateUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/users/${id}`)
      .then(({ data }) => setData(data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Spinner />
      </div>
    );

  if (!data)
    return (
      <div className="container-app py-24 text-center">
        <h1 className="font-display text-2xl font-bold">User not found</h1>
      </div>
    );

  const { user, jobsPosted } = data;
  const isMe = me && me._id === user._id;

  const onSaved = (updated) => {
    setData((d) => ({ ...d, user: updated }));
    if (isMe) updateUser(updated);
    setEditing(false);
  };

  return (
    <div className="container-app max-w-4xl py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header card */}
        <div className="card overflow-hidden">
          <div className="h-28 bg-gradient-to-r from-brand-500 to-emerald-500" />
          <div className="px-7 pb-7">
            <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <Avatar src={user.avatar} name={user.name} size="xl" className="ring-4" />
                <div className="mb-1">
                  <h1 className="font-display text-2xl font-extrabold text-ink-900">
                    {user.name}
                  </h1>
                  <p className="text-ink-500">{user.title || (user.role === "client" ? "Client" : "Freelancer")}</p>
                </div>
              </div>
              {isMe && (
                <button onClick={() => setEditing(true)} className="btn-outline btn-md">
                  <Pencil size={15} /> Edit profile
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-600">
              <span className="inline-flex items-center gap-1.5 capitalize">
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  {user.role}
                </span>
              </span>
              {user.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} /> {user.location}
                </span>
              )}
              <Stars value={user.rating} count={user.reviewsCount} />
              {user.role === "freelancer" && user.hourlyRate > 0 && (
                <span className="font-display font-bold text-ink-900">
                  {money(user.hourlyRate)}/hr
                </span>
              )}
              {user.role === "client" && (
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase size={15} /> {jobsPosted} job{jobsPosted === 1 ? "" : "s"} posted
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_280px]">
          <div className="card p-7">
            <h2 className="font-display text-lg font-bold text-ink-900">About</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-600">
              {user.bio || "This user hasn't added a bio yet."}
            </p>

            {user.role === "freelancer" && (
              <>
                <h2 className="mt-7 font-display text-lg font-bold text-ink-900">Skills</h2>
                {user.skills?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {user.skills.map((s) => (
                      <span key={s} className="chip-brand">{s}</span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-ink-400">No skills added yet.</p>
                )}
              </>
            )}
          </div>

          <div className="card h-fit p-6">
            <h3 className="font-display font-bold text-ink-900">Details</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Member since">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-ink-400" />
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </Row>
              <Row label="Rating">
                {user.rating ? `${user.rating.toFixed(1)} / 5` : "No reviews yet"}
              </Row>
              {user.role === "freelancer" && (
                <Row label="Hourly rate">
                  {user.hourlyRate > 0 ? `${money(user.hourlyRate)}/hr` : "—"}
                </Row>
              )}
            </dl>
          </div>
        </div>
      </motion.div>

      {editing && (
        <EditModal user={user} onClose={() => setEditing(false)} onSaved={onSaved} />
      )}
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-ink-400">{label}</dt>
      <dd className="font-medium text-ink-800">{children}</dd>
    </div>
  );
}

function EditModal({ user, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: user.name || "",
    title: user.title || "",
    bio: user.bio || "",
    location: user.location || "",
    avatar: user.avatar || "",
    hourlyRate: user.hourlyRate || 0,
  });
  const [skills, setSkills] = useState(user.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addSkill = (e) => {
    e.preventDefault();
    const s = skillInput.trim();
    if (s && !skills.includes(s)) {
      setSkills([...skills, s]);
      setSkillInput("");
    }
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put("/users/profile", {
        ...form,
        hourlyRate: Number(form.hourlyRate),
        skills,
      });
      toast.success("Profile updated");
      onSaved(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto p-4">
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative z-10 my-8 w-full max-w-lg rounded-3xl bg-white p-7 shadow-lift"
      >
        <button onClick={onClose} className="absolute right-5 top-5 text-ink-400 hover:text-ink-700">
          <X size={20} />
        </button>
        <h2 className="font-display text-xl font-bold text-ink-900">Edit profile</h2>

        <form onSubmit={save} className="mt-5 space-y-4">
          <div>
            <label className="label">Full name</label>
            <input required value={form.name} onChange={set("name")} className="input" />
          </div>
          {user.role === "freelancer" && (
            <div>
              <label className="label">Professional title</label>
              <input
                value={form.title}
                onChange={set("title")}
                placeholder="e.g. Senior Full-Stack Developer"
                className="input"
              />
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Location</label>
              <input value={form.location} onChange={set("location")} className="input" />
            </div>
            {user.role === "freelancer" && (
              <div>
                <label className="label">Hourly rate ($)</label>
                <input
                  type="number"
                  min="0"
                  value={form.hourlyRate}
                  onChange={set("hourlyRate")}
                  className="input"
                />
              </div>
            )}
          </div>
          <div>
            <label className="label">Avatar URL</label>
            <input
              value={form.avatar}
              onChange={set("avatar")}
              placeholder="https://…"
              className="input"
            />
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={set("bio")}
              className="input resize-none"
            />
          </div>
          {user.role === "freelancer" && (
            <div>
              <label className="label">Skills</label>
              <div className="flex gap-2">
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSkill(e)}
                  placeholder="Add a skill"
                  className="input"
                />
                <button onClick={addSkill} className="btn-outline btn-md shrink-0">
                  <Plus size={16} />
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
          )}

          <div className="flex justify-end gap-3 border-t border-ink-100 pt-4">
            <button type="button" onClick={onClose} className="btn-ghost btn-md">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary btn-md">
              {saving ? <Spinner size={18} /> : "Save changes"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
