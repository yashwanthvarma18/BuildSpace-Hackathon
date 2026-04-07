import React from "react";
import { Code2, GitBranch, Users, Sparkles, ArrowRight } from "lucide-react";

const badgeMap = {
  looking_for_team: "from-emerald-500 to-teal-500",
  in_progress: "from-indigo-500 to-blue-500",
  completed: "from-slate-500 to-slate-700",
};

export default function ProjectCard({ project, currentUser, onView, onJoin }) {
  const ownerId = project.owner?._id || project.owner;
  const userId = currentUser?._id;

  const isOwner = !!userId && ownerId?.toString() === userId.toString();

  const isJoined = !!userId && Array.isArray(project.collaborators)
    ? project.collaborators.some((member) => {
        const memberId = member?._id || member;
        return memberId?.toString() === userId.toString();
      })
    : false;

  const ownerName = project.owner?.name || "Unknown";
  const ownerInitial = (ownerName || "U").slice(0, 1).toUpperCase();
  const status = project.status || "looking_for_team";

  const buttonLabel = isOwner
    ? "Your project"
    : isJoined
    ? "Joined"
    : "Join team";

  return (
    <div
      className="
        group relative overflow-hidden rounded-3xl border border-slate-200
        bg-white p-6 shadow-soft
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:border-indigo-300
        hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)]
        dark:border-slate-800 dark:bg-slate-900
        dark:hover:border-indigo-500/60
        dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]
      "
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-transparent to-cyan-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-indigo-500/10 dark:to-cyan-500/10" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105">
              <Code2 size={22} />
              <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border border-white bg-slate-950 text-[10px] font-bold text-white">
                {ownerInitial}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                By {ownerName}
              </p>
            </div>
          </div>

          <span
            className={`rounded-full bg-gradient-to-r ${badgeMap[status] || badgeMap.looking_for_team} px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm`}
          >
            {status.replace(/_/g, " ")}
          </span>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(project.techStack || []).slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="
                rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600
                transition-all duration-300
                group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700
                dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300
                dark:group-hover:border-indigo-500/30 dark:group-hover:bg-indigo-500/10 dark:group-hover:text-indigo-300
              "
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-4 rounded-2xl bg-slate-50 p-4 transition-colors duration-300 group-hover:bg-slate-100 dark:bg-slate-950/50 dark:group-hover:bg-slate-950/80 sm:grid-cols-3">
          <Info
            icon={<Users size={13} />}
            label="Team"
            value={`${(project.collaborators || []).length} members`}
          />
          <Info
            icon={<Sparkles size={13} />}
            label="Looking for"
            value={(project.lookingForRoles || []).slice(0, 2).join(", ") || "Collaborators"}
          />
          <Info
            icon={<GitBranch size={13} />}
            label="Repo"
            value={project.repositoryUrl || "Not linked"}
          />
        </div>

        <div className="mt-5 flex gap-3">
          <button
            onClick={() => onView?.(project)}
            className="
              flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700
              transition-all duration-300 hover:bg-slate-100
              dark:border-slate-800 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800
            "
          >
            View details
          </button>

          {!isOwner ? (
            <button
              onClick={() => !isJoined && onJoin?.(project)}
              disabled={isJoined}
              className={`
                inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium
                transition-all duration-300
                ${isJoined
                  ? "cursor-not-allowed border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                  : "bg-slate-900 text-white hover:scale-[1.01] hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                }
              `}
            >
              {buttonLabel}
              {!isJoined && <ArrowRight size={15} />}
            </button>
          ) : (
            <div className="
              flex-1 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-center text-sm font-medium text-indigo-700
              dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300
            ">
              You own this project
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {icon}
        {label}
      </div>
      <div className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}