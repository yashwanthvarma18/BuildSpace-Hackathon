import React from "react";
import {
  BriefcaseBusiness,
  Code2,
  Trophy,
  Users,
  ArrowUpRight,
  Eye,
} from "lucide-react";

const iconMap = {
  teammate: Users,
  role: BriefcaseBusiness,
  hackathon: Trophy,
  opensource: Code2,
};

export default function OpportunityCard({ opportunity, onView }) {
  const Icon = iconMap[opportunity.type] || BriefcaseBusiness;

  return (
    <div
      className="
        group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-soft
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
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:from-slate-800 dark:to-slate-700 dark:text-white">
            <Icon size={20} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                {opportunity.title}
              </h3>
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                {opportunity.type}
              </span>
            </div>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {opportunity.organization} • {opportunity.location || "Remote"} • Deadline:{" "}
              {opportunity.deadline}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {opportunity.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(opportunity.skills || []).map((skill) => (
            <span
              key={skill}
              className="
                rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600
                transition-all duration-300
                group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700
                dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300
                dark:group-hover:border-indigo-500/30 dark:group-hover:bg-indigo-500/10 dark:group-hover:text-indigo-300
              "
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          {onView && (
            <button
              onClick={() => onView(opportunity)}
              className="
                inline-flex flex-1 items-center justify-center gap-2 rounded-full
                border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700
                transition-all duration-300 hover:bg-slate-100
                dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800
              "
            >
              <Eye size={15} />
              View details
            </button>
          )}

          {opportunity.contactUrl && (
            <a
              href={opportunity.contactUrl}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white
                transition-all duration-300 hover:scale-[1.01] hover:bg-slate-700
                dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200
              "
            >
              Open link
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}