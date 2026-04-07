import React from "react";

export default function StatCard({ label, value, helper, icon: Icon }) {
  return (
    <div
      className="
        group rounded-3xl border border-slate-200 bg-white p-5 shadow-soft
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:border-indigo-300
        hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)]
        dark:border-slate-800 dark:bg-slate-900
        dark:hover:border-indigo-500/60
        dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]
      "
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
            {value}
          </div>
          {helper && (
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{helper}</div>
          )}
        </div>

        {Icon && (
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:scale-105 dark:bg-indigo-500/15 dark:text-indigo-300">
            <Icon size={18} />
          </div>
        )}
      </div>
    </div>
  );
}