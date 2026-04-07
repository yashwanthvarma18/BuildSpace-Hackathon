import React, { useEffect, useState } from "react";
import api from "../services/api";
import OpportunityCard from "../components/OpportunityCard";
import Modal from "../components/Modal";
import ProfileModal from "../components/ProfileModal";

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get("/opportunities", { params: { q, type } })
      .then((res) => setOpportunities(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [q, type]);

  const openProfile = async (person) => {
    const id = person?._id || person;
    if (!id) return;

    setProfileOpen(true);
    setProfileLoading(true);
    setProfileData(null);

    try {
      const { data } = await api.get(`/auth/${id}`);
      setProfileData(data);
    } catch (err) {
      setProfileOpen(false);
      setTimeout(() => setProfileData(null), 220);
    } finally {
      setProfileLoading(false);
    }
  };

  const closeProfile = () => {
    setProfileOpen(false);
    setTimeout(() => setProfileData(null), 220);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Opportunity board
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Browse teammate searches, roles, hackathons, and open-source openings.
        </p>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search opportunities"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
          >
            <option value="">All types</option>
            <option value="teammate">Teammate</option>
            <option value="role">Role</option>
            <option value="hackathon">Hackathon</option>
            <option value="opensource">Open source</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-5">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="mt-4 h-6 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="mt-3 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
                <div className="mt-2 h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            ))
          : opportunities.map((opp) => (
              <OpportunityCard
                key={opp._id}
                opportunity={opp}
                onView={setSelectedOpportunity}
              />
            ))}

        {!loading && opportunities.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-950/40">
            No opportunities found.
          </div>
        )}
      </div>

      <Modal
        open={!!selectedOpportunity}
        onClose={() => setSelectedOpportunity(null)}
        title={selectedOpportunity?.title || "Opportunity details"}
        width="max-w-4xl"
      >
        {selectedOpportunity && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <InfoBlock label="Organization" value={selectedOpportunity.organization} />
              <InfoBlock label="Type" value={selectedOpportunity.type} />
              <InfoBlock label="Deadline" value={selectedOpportunity.deadline} />
              <InfoBlock label="Location" value={selectedOpportunity.location || "Remote"} />
            </div>

            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              {selectedOpportunity.description}
            </p>

            <InfoPanel title="Skills required" items={selectedOpportunity.skills || []} />

            <ClickablePeoplePanel
              title="Posted by"
              people={[selectedOpportunity.postedBy].filter(Boolean)}
              onPersonClick={openProfile}
            />

            {selectedOpportunity.contactUrl && (
              <a
                href={selectedOpportunity.contactUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900"
              >
                Open link
              </a>
            )}
          </div>
        )}
      </Modal>

      <ProfileModal
        open={profileOpen}
        loading={profileLoading}
        profile={profileData}
        onClose={closeProfile}
      />
    </div>
  );
}

function InfoPanel({ title, items = [] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.length ? (
          items.map((item) => (
            <span
              key={item}
              className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300"
            >
              {item}
            </span>
          ))
        ) : (
          <span className="text-sm text-slate-500 dark:text-slate-400">No data</span>
        )}
      </div>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}

function ClickablePeoplePanel({ title, people = [], onPersonClick }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {people.length ? (
          people.map((person) => {
            const name = person?.name || person?.email || "Unknown";
            return (
              <button
                key={person?._id || name}
                onClick={() => onPersonClick(person)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
              >
                {name}
              </button>
            );
          })
        ) : (
          <span className="text-sm text-slate-500 dark:text-slate-400">No people listed</span>
        )}
      </div>
    </div>
  );
}