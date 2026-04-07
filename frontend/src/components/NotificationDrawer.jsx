import React from "react";
import { X, CircleCheck } from "lucide-react";

export default function NotificationDrawer({ open, onClose, notifications = [] }) {
  return (
    <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-md transform bg-white shadow-2xl transition dark:bg-slate-950 ${open ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Notifications</h3>
        <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800"><X size={18} /></button>
      </div>
      <div className="max-h-[calc(100vh-64px)] overflow-y-auto p-4">
        {notifications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            No notifications yet.
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n._id} className={`rounded-2xl border p-4 ${n.read ? "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900" : "border-indigo-200 bg-indigo-50/70 dark:border-indigo-500/20 dark:bg-indigo-500/10"}`}>
                <div className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 shrink-0 text-indigo-600" size={18} />
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{n.message}</div>
                    {n.link && <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{n.link}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
