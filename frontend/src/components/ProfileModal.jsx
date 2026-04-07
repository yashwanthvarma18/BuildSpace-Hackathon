import React from "react";
import {
  X,
  Github,
  Globe,
  MapPin,
  Mail,
  UserRound,
  BadgeCheck,
  Sparkles,
} from "lucide-react";

export default function ProfileModal({ open, loading, profile, onClose }) {
  const isVisible = open || loading || !!profile;

  if (!isVisible) return null;

  const name = profile?.name || "Profile";
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center px-4 transition-opacity duration-300 ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className={`
          relative w-full max-w-3xl overflow-hidden rounded-[2rem]
          border border-white/10 bg-white shadow-2xl
          transition-all duration-300 ease-out
          dark:bg-slate-900
          ${open ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5" />

        <div className="relative z-10">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-indigo-500/20">
                {initials}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {loading ? "Loading profile..." : name}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Public profile
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X size={18} />
            </button>
          </div>

          {loading ? (
            <ProfileSkeleton />
          ) : profile ? (
            <div className="grid gap-6 p-6 md:grid-cols-[280px_minmax(0,1fr)]">
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/40">
                <div className="flex items-start gap-4">
                  <div className="grid h-20 w-20 place-items-center rounded-[1.5rem] bg-gradient-to-br from-indigo-600 to-cyan-500 text-2xl font-bold text-white shadow-lg">
                    {initials}
                  </div>

                  <div className="min-w-0">
                    <h4 className="truncate text-2xl font-bold text-slate-900 dark:text-white">
                      {profile.name}
                    </h4>
                    <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      <BadgeCheck size={13} />
                      {profile.role || "student"}
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  <InfoRow icon={<MapPin size={16} />} text={profile.location || "No location set"} />
                  <InfoRow icon={<Mail size={16} />} text={profile.email || "No email"} />
                </div>

                <div className="mt-5 space-y-3">
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  )}

                  {profile.portfolioUrl && (
                    <a
                      href={profile.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                    >
                      <Globe size={16} />
                      Portfolio
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-5">
                <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/40">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <UserRound size={16} />
                    About
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {profile.bio || "No bio added yet."}
                  </p>
                </section>

                <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/40">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Sparkles size={16} />
                    Skills
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(profile.skills || []).length ? (
                      profile.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-500 dark:text-slate-400">No skills added</span>
                    )}
                  </div>
                </section>

                <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/40">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    Interests
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(profile.interests || []).length ? (
                      profile.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                        >
                          {interest}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-500 dark:text-slate-400">No interests added</span>
                    )}
                  </div>
                </section>
              </div>
            </div>
          ) : (
            <div className="p-6 text-sm text-slate-500 dark:text-slate-400">
              Profile not available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, text }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-slate-400">{icon}</span>
      <span className="truncate">{text}</span>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="grid gap-6 p-6 md:grid-cols-[280px_minmax(0,1fr)]">
      <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="flex items-start gap-4">
          <div className="h-20 w-20 animate-pulse rounded-[1.5rem] bg-slate-200 dark:bg-slate-800" />
          <div className="flex-1 space-y-3">
            <div className="h-6 w-36 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-5 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="h-4 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="h-5 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/40">
          <div className="h-5 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-8 w-20 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}