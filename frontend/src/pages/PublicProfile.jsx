import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { Github, Globe, Mail, MapPin } from "lucide-react";

export default function PublicProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get(`/auth/${id}`).then((res) => setProfile(res.data)).catch(() => {});
  }, [id]);

  if (!profile) {
    return <div className="mx-auto max-w-3xl px-4 py-10 text-slate-500">Profile not found.</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{profile.name}</h1>
        <p className="mt-1 text-indigo-600 dark:text-indigo-400 capitalize">{profile.role}</p>
        <p className="mt-4 text-slate-600 dark:text-slate-300">{profile.bio || "No bio added yet."}</p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2"><MapPin size={16} />{profile.location || "N/A"}</span>
          <span className="inline-flex items-center gap-2"><Mail size={16} />{profile.email}</span>
          {profile.githubUrl && <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-indigo-600"><Github size={16} />GitHub</a>}
          {profile.portfolioUrl && <a href={profile.portfolioUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-indigo-600"><Globe size={16} />Portfolio</a>}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {(profile.skills || []).map((skill) => (
            <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
