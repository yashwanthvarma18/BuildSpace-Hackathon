import React, { useMemo, useState } from "react";
import { Github, Globe, Mail, MapPin, Save, Share2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    skills: (user?.skills || []).join(", "),
    interests: (user?.interests || []).join(", "),
    githubUrl: user?.githubUrl || "",
    portfolioUrl: user?.portfolioUrl || "",
    location: user?.location || "",
    role: user?.role || "student"
  });
  const [saving, setSaving] = useState(false);

  const skills = useMemo(
    () => form.skills.split(",").map((s) => s.trim()).filter(Boolean),
    [form.skills]
  );

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        ...form,
        skills,
        interests: form.interests.split(",").map((s) => s.trim()).filter(Boolean)
      });
    } finally {
      setSaving(false);
    }
  };

  const shareLink = `${window.location.origin}/profile/${user?._id || ""}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="grid h-32 w-32 shrink-0 place-items-center rounded-[2rem] bg-gradient-to-br from-indigo-600 to-cyan-500 text-4xl font-bold text-white shadow-lg">
            {(user?.name || "U").slice(0, 1).toUpperCase()}
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{user?.name || "Your profile"}</h1>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 capitalize">
                {user?.role || "student"}
              </span>
            </div>
            <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">
              Build a professional developer profile and share your public card with teammates or recruiters.
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
              <Info icon={<MapPin size={16} />} text={user?.location || "Location not set"} />
              <Info icon={<Mail size={16} />} text={user?.email || "Email not available"} />
              {user?.githubUrl && <a className="inline-flex items-center gap-2 hover:text-indigo-600" href={user.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
              {user?.portfolioUrl && <a className="inline-flex items-center gap-2 hover:text-indigo-600" href={user.portfolioUrl} target="_blank" rel="noreferrer"><Globe size={16} /> Portfolio</a>}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => navigator.clipboard.writeText(shareLink)} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900">
                <Share2 size={16} /> Copy share link
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="mt-8 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Field label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} as="select">
              <option value="student">Student</option>
              <option value="mentor">Mentor</option>
              <option value="recruiter">Recruiter</option>
            </Field>
          </div>
          <Field label="Bio" textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Skills" helper="Comma separated" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
            <Field label="Interests" helper="Comma separated" value={form.interests} onChange={(e) => setForm({ ...form, interests: e.target.value })} />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="GitHub URL" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
            <Field label="Portfolio URL" value={form.portfolioUrl} onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })} />
            <Field label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <button disabled={saving} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            <Save size={16} /> {saving ? "Saving..." : "Save profile"}
          </button>
        </form>

        <div className="mt-8 rounded-3xl bg-slate-50 p-5 dark:bg-slate-950/60">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Skills preview</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, helper, textarea, as = "input", children, ...props }) {
  const base = "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white";
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      {textarea ? (
        <textarea rows="4" {...props} className={base} />
      ) : as === "select" ? (
        <select {...props} className={base}>{children}</select>
      ) : (
        <input {...props} className={base} />
      )}
      {helper && <span className="mt-1 block text-xs text-slate-400">{helper}</span>}
    </label>
  );
}

function Info({ icon, text }) {
  return (
    <div className="inline-flex items-center gap-2">
      {icon}
      <span>{text}</span>
    </div>
  );
}
