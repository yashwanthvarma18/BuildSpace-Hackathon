import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-3xl place-items-center px-4 py-10 text-center">
      <div>
        <div className="text-6xl font-black text-slate-900 dark:text-white">404</div>
        <p className="mt-3 text-slate-500 dark:text-slate-400">The page you are looking for does not exist.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
          Go back home
        </Link>
      </div>
    </div>
  );
}
