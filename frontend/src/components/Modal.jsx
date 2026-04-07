import React from "react";
import { X } from "lucide-react";

export default function Modal({ open, title, onClose, children, width = "max-w-2xl" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-slate-950/70" onClick={onClose} />
      <div className={`relative w-full ${width} rounded-3xl border border-white/10 bg-white dark:bg-slate-900 shadow-soft overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 px-6 py-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
