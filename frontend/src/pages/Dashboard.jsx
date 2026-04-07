import React, { useEffect, useMemo, useState } from "react";
import {
  Filter,
  Plus,
  Search,
  Rocket,
  Users2,
  Sparkles,
  LayoutGrid,
  SlidersHorizontal,
  RefreshCcw,
} from "lucide-react";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";
import OpportunityCard from "../components/OpportunityCard";
import Modal from "../components/Modal";
import StatCard from "../components/StatCard";
import ProfileModal from "../components/ProfileModal";
import { useAuth } from "../context/AuthContext";

const emptyProject = {
  title: "",
  description: "",
  techStack: "",
  lookingForRoles: "",
  tags: "",
  repositoryUrl: "",
};

const emptyOpportunity = {
  title: "",
  organization: "",
  type: "teammate",
  description: "",
  deadline: "",
  skills: "",
  contactUrl: "",
  location: "Remote",
};

const defaultFilters = {
  q: "",
  skill: "",
  type: "",
  status: "",
};

export default function Dashboard() {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [draftFilters, setDraftFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);

  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openProjectModal, setOpenProjectModal] = useState(false);
  const [openOpportunityModal, setOpenOpportunityModal] = useState(false);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [opportunityForm, setOpportunityForm] = useState(emptyOpportunity);

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);

  const fetchData = async (filters = defaultFilters) => {
    try {
      setLoading(true);
      setError("");

      const [projectsRes, opportunitiesRes] = await Promise.all([
        api.get("/projects", {
          params: {
            q: filters.q,
            skill: filters.skill,
            status: filters.status,
            sort: "recent",
          },
        }),
        api.get("/opportunities", {
          params: {
            q: filters.q,
            type: filters.type,
            skill: filters.skill,
            sort: "recent",
          },
        }),
      ]);

      setProjects(projectsRes.data || []);
      setOpportunities(opportunitiesRes.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(appliedFilters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedFilters]);

  const allSkills = useMemo(() => {
    const skills = new Set();
    projects.forEach((p) => (p.techStack || []).forEach((s) => skills.add(s)));
    opportunities.forEach((o) => (o.skills || []).forEach((s) => skills.add(s)));
    return [...skills].sort((a, b) => a.localeCompare(b));
  }, [projects, opportunities]);

  const stats = useMemo(
    () => [
      {
        label: "Projects",
        value: projects.length,
        helper: "Active collaboration posts",
        icon: LayoutGrid,
      },
      {
        label: "Opportunities",
        value: opportunities.length,
        helper: "Teammates, roles, hackathons",
        icon: Sparkles,
      },
      {
        label: "Community",
        value: user ? "Live" : "Guest",
        helper: "Profile-based networking",
        icon: Users2,
      },
    ],
    [projects.length, opportunities.length, user]
  );

  const runSearch = (e) => {
    e.preventDefault();
    setAppliedFilters({ ...draftFilters });
  };

  const resetSearch = () => {
    const reset = { ...defaultFilters };
    setDraftFilters(reset);
    setAppliedFilters(reset);
  };

  const submitProject = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      await api.post("/projects", {
        title: projectForm.title,
        description: projectForm.description,
        techStack: projectForm.techStack
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        lookingForRoles: projectForm.lookingForRoles
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        tags: projectForm.tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        repositoryUrl: projectForm.repositoryUrl,
      });

      setProjectForm(emptyProject);
      setOpenProjectModal(false);
      await fetchData(appliedFilters);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create project");
    } finally {
      setBusy(false);
    }
  };

  const submitOpportunity = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      await api.post("/opportunities", {
        title: opportunityForm.title,
        organization: opportunityForm.organization,
        type: opportunityForm.type,
        description: opportunityForm.description,
        deadline: opportunityForm.deadline,
        skills: opportunityForm.skills.split(",").map((s) => s.trim()).filter(Boolean),
        contactUrl: opportunityForm.contactUrl,
        location: opportunityForm.location,
      });

      setOpportunityForm(emptyOpportunity);
      setOpenOpportunityModal(false);
      await fetchData(appliedFilters);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create opportunity");
    } finally {
      setBusy(false);
    }
  };

  const joinProject = async (project) => {
    try {
      await api.post(`/projects/${project._id}/join`);
      await fetchData(appliedFilters);
    } catch (err) {
      setError(err.response?.data?.message || "Could not join project");
    }
  };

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
      setError(err.response?.data?.message || "Could not load profile");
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
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white shadow-soft sm:p-8">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-indigo-500 blur-3xl" />
          <div className="absolute right-0 top-24 h-64 w-64 rounded-full bg-cyan-500 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-violet-500 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]">
            <Rocket size={13} />
            BuildSpace Dashboard
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
            Find teammates, launch projects, and discover opportunities in one place.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            A modern collaboration space for student developers — built to feel active,
            premium, and community-driven.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setOpenProjectModal(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-slate-200"
            >
              <Plus size={16} />
              New project
            </button>

            <button
              onClick={() => setOpenOpportunityModal(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-white/15"
            >
              <Users2 size={16} />
              Post opportunity
            </button>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              <SlidersHorizontal size={13} />
              Browse the feed
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Search projects and opportunities with precision
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Search by skill, project name, role, or opportunity type.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:bg-slate-950/50 dark:text-slate-400">
            {loading
              ? "Loading results..."
              : `${projects.length} projects • ${opportunities.length} opportunities`}
          </div>
        </div>

        <form
          onSubmit={runSearch}
          className="mt-6 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/40"
        >
          <div className="grid gap-3 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                value={draftFilters.q}
                onChange={(e) =>
                  setDraftFilters((prev) => ({ ...prev, q: e.target.value }))
                }
                placeholder="Search projects, teams, opportunities..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div className="relative lg:col-span-3">
              <Filter
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <select
                value={draftFilters.skill}
                onChange={(e) =>
                  setDraftFilters((prev) => ({ ...prev, skill: e.target.value }))
                }
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                <option value="">All skills</option>
                {allSkills.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={draftFilters.type}
                onChange={(e) =>
                  setDraftFilters((prev) => ({ ...prev, type: e.target.value }))
                }
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                <option value="">All opportunity types</option>
                <option value="teammate">Teammate</option>
                <option value="role">Role</option>
                <option value="hackathon">Hackathon</option>
                <option value="opensource">Open source</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={draftFilters.status}
                onChange={(e) =>
                  setDraftFilters((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                <option value="">All project status</option>
                <option value="looking_for_team">Looking for team</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "MongoDB", "ML", "Hackathon"].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setDraftFilters((prev) => ({
                      ...prev,
                      q: chip,
                    }))
                  }
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={resetSearch}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RefreshCcw size={15} />
                Reset
              </button>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.01] hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Search size={15} />
                {loading ? "Searching..." : "Search"}
              </button>
            </div>
          </div>
        </form>
      </section>

      {error && (
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <section className="space-y-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Projects
            </h2>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {projects.length} live
            </div>
          </div>

          <div className="grid gap-5">
            {loading ? (
              <SkeletonGrid count={3} />
            ) : (
              <>
                {projects.map((project) => (
                  <ProjectCard
                    key={project._id}
                    project={project}
                    currentUser={user}
                    onView={setSelectedProject}
                    onJoin={joinProject}
                  />
                ))}

                {projects.length === 0 && (
                  <EmptyState
                    title="No projects found"
                    text="Create a project or clear the filters to see more."
                  />
                )}
              </>
            )}
          </div>
        </section>

        <section className="space-y-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Opportunities
            </h2>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {opportunities.length} live
            </div>
          </div>

          <div className="space-y-5">
            {loading ? (
              <SkeletonGrid count={3} small />
            ) : (
              <>
                {opportunities.map((opportunity) => (
                  <OpportunityCard
                    key={opportunity._id}
                    opportunity={opportunity}
                    onView={setSelectedOpportunity}
                  />
                ))}

                {opportunities.length === 0 && (
                  <EmptyState
                    title="No opportunities yet"
                    text="Post a teammate search, role, hackathon, or open-source opening."
                  />
                )}
              </>
            )}
          </div>
        </section>
      </div>

      <Modal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || "Project details"}
        width="max-w-4xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              {selectedProject.description}
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <InfoPanel title="Tech stack" items={selectedProject.techStack || []} />
              <InfoPanel title="Looking for" items={selectedProject.lookingForRoles || []} />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ClickablePeoplePanel
                title="Owner"
                people={[selectedProject.owner].filter(Boolean)}
                onPersonClick={openProfile}
              />

              <ClickablePeoplePanel
                title="Collaborators"
                people={selectedProject.collaborators || []}
                onPersonClick={openProfile}
              />
            </div>

            <InfoPanel title="Tags" items={selectedProject.tags || []} />

            {selectedProject.repositoryUrl && (
              <a
                href={selectedProject.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900"
              >
                Open repository
              </a>
            )}
          </div>
        )}
      </Modal>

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

      <Modal
        open={openProjectModal}
        onClose={() => setOpenProjectModal(false)}
        title="Create project"
      >
        <form onSubmit={submitProject} className="grid gap-4">
          <Input
            label="Title"
            value={projectForm.title}
            onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
          />
          <Textarea
            label="Description"
            value={projectForm.description}
            onChange={(e) =>
              setProjectForm({ ...projectForm, description: e.target.value })
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Tech stack"
              helper="Comma separated"
              value={projectForm.techStack}
              onChange={(e) =>
                setProjectForm({ ...projectForm, techStack: e.target.value })
              }
            />
            <Input
              label="Looking for roles"
              helper="Comma separated"
              value={projectForm.lookingForRoles}
              onChange={(e) =>
                setProjectForm({ ...projectForm, lookingForRoles: e.target.value })
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Tags"
              helper="Comma separated"
              value={projectForm.tags}
              onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
            />
            <Input
              label="Repository URL"
              value={projectForm.repositoryUrl}
              onChange={(e) =>
                setProjectForm({ ...projectForm, repositoryUrl: e.target.value })
              }
            />
          </div>

          <button
            disabled={busy}
            className="rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:scale-[1.01] hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Saving..." : "Create project"}
          </button>
        </form>
      </Modal>

      <Modal
        open={openOpportunityModal}
        onClose={() => setOpenOpportunityModal(false)}
        title="Post opportunity"
      >
        <form onSubmit={submitOpportunity} className="grid gap-4">
          <Input
            label="Title"
            value={opportunityForm.title}
            onChange={(e) =>
              setOpportunityForm({ ...opportunityForm, title: e.target.value })
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Organization"
              value={opportunityForm.organization}
              onChange={(e) =>
                setOpportunityForm({ ...opportunityForm, organization: e.target.value })
              }
            />
            <Select
              label="Type"
              value={opportunityForm.type}
              onChange={(e) =>
                setOpportunityForm({ ...opportunityForm, type: e.target.value })
              }
              options={[
                { value: "teammate", label: "Teammate" },
                { value: "role", label: "Role" },
                { value: "hackathon", label: "Hackathon" },
                { value: "opensource", label: "Open source" },
              ]}
            />
          </div>

          <Textarea
            label="Description"
            value={opportunityForm.description}
            onChange={(e) =>
              setOpportunityForm({ ...opportunityForm, description: e.target.value })
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Deadline"
              value={opportunityForm.deadline}
              onChange={(e) =>
                setOpportunityForm({ ...opportunityForm, deadline: e.target.value })
              }
            />
            <Input
              label="Location"
              value={opportunityForm.location}
              onChange={(e) =>
                setOpportunityForm({ ...opportunityForm, location: e.target.value })
              }
            />
          </div>

          <Input
            label="Skills"
            helper="Comma separated"
            value={opportunityForm.skills}
            onChange={(e) =>
              setOpportunityForm({ ...opportunityForm, skills: e.target.value })
            }
          />

          <Input
            label="Contact URL"
            value={opportunityForm.contactUrl}
            onChange={(e) =>
              setOpportunityForm({ ...opportunityForm, contactUrl: e.target.value })
            }
          />

          <button
            disabled={busy}
            className="rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:scale-[1.01] hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Publishing..." : "Publish opportunity"}
          </button>
        </form>
      </Modal>
    </div>
  );
}

function Input({ label, helper, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
      />
      {helper && <span className="mt-1 block text-xs text-slate-400">{helper}</span>}
    </label>
  );
}

function Textarea({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <textarea
        {...props}
        rows="5"
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
      />
    </label>
  );
}

function Select({ label, options = [], ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <select
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-950/40">
      <div className="text-lg font-semibold text-slate-900 dark:text-white">{title}</div>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{text}</p>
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

function SkeletonGrid({ count = 3, small = false }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 ${
            small ? "min-h-[160px]" : "min-h-[240px]"
          }`}
        >
          <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-3 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 flex gap-2">
            <div className="h-8 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-8 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </>
  );
}