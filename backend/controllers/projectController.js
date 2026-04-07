const Project = require("../models/Project");
const Notification = require("../models/Notification");

const getProjects = async (req, res) => {
  try {
    const { q = "", skill = "", status = "", sort = "recent" } = req.query;

    const filter = {};
    if (status) filter.status = status;

    const andConditions = [];

    if (skill) {
      andConditions.push({
        $or: [
          { techStack: { $in: [new RegExp(skill, "i")] } },
          { lookingForRoles: { $in: [new RegExp(skill, "i")] } },
          { tags: { $in: [new RegExp(skill, "i")] } },
        ],
      });
    }

    if (q) {
      andConditions.push({
        $or: [
          { title: new RegExp(q, "i") },
          { description: new RegExp(q, "i") },
          { techStack: { $in: [new RegExp(q, "i")] } },
          { tags: { $in: [new RegExp(q, "i")] } },
        ],
      });
    }

    if (andConditions.length > 0) {
      filter.$and = andConditions;
    }

    const sortOption =
      sort === "popular"
        ? { collaborators: -1, createdAt: -1 }
        : { createdAt: -1 };

    const projects = await Project.find(filter)
      .populate("owner", "name email role githubUrl portfolioUrl location skills")
      .populate("collaborators", "name email role")
      .sort(sortOption);

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email role githubUrl portfolioUrl location skills")
      .populate("collaborators", "name email role");

    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      techStack = [],
      lookingForRoles = [],
      tags = [],
      status = "looking_for_team",
      repositoryUrl = "",
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const project = await Project.create({
      title,
      description,
      techStack,
      lookingForRoles,
      tags,
      status,
      repositoryUrl,
      owner: req.user._id,
      collaborators: [req.user._id],
    });

    await Notification.create({
      user: req.user._id,
      type: "project",
      message: `You created "${project.title}"`,
      link: `/projects/${project._id}`,
    });

    if (req.io) {
      req.io.emit("project:created", {
        _id: project._id,
        title,
        description,
        techStack,
        lookingForRoles,
        tags,
        status,
        repositoryUrl,
        owner: req.user,
        collaborators: [req.user],
        createdAt: project.createdAt,
      });
    }

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const isOwner = project.owner.toString() === req.user._id.toString();
    if (!isOwner) {
      return res.status(403).json({ message: "Only the owner can update this project" });
    }

    const fields = [
      "title",
      "description",
      "techStack",
      "lookingForRoles",
      "tags",
      "status",
      "repositoryUrl",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        project[field] = req.body[field];
      }
    });

    const updated = await project.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const isOwner = project.owner.toString() === req.user._id.toString();
    if (!isOwner) {
      return res.status(403).json({ message: "Only the owner can delete this project" });
    }

    await project.deleteOne();
    res.json({ message: "Project deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const joinProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email role")
      .populate("collaborators", "name email role");

    if (!project) return res.status(404).json({ message: "Project not found" });

    const userId = req.user._id.toString();
    const ownerId = project.owner._id.toString();

    if (ownerId === userId) {
      return res.status(200).json({
        message: "You are the owner of this project",
        project,
        isOwner: true,
        alreadyJoined: true,
      });
    }

    const alreadyJoined = project.collaborators.some(
      (member) => member._id.toString() === userId
    );

    if (alreadyJoined) {
      return res.status(200).json({
        message: "You are already a collaborator",
        project,
        isOwner: false,
        alreadyJoined: true,
      });
    }

    project.collaborators.push(req.user._id);
    await project.save();

    await Notification.create({
      user: project.owner._id,
      type: "project",
      message: `${req.user.name} joined your project "${project.title}"`,
      link: `/projects/${project._id}`,
    });

    if (req.io) {
      req.io.emit("notification", {
        userId: project.owner._id.toString(),
        message: `${req.user.name} joined your project "${project.title}"`,
        link: `/projects/${project._id}`,
      });
    }

    const updatedProject = await Project.findById(project._id)
      .populate("owner", "name email role githubUrl portfolioUrl location skills")
      .populate("collaborators", "name email role");

    res.json({
      message: "Joined project successfully",
      project: updatedProject,
      isOwner: false,
      alreadyJoined: false,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const inviteCollaborator = async (req, res) => {
  try {
    const { email } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ message: "Project not found" });
    if (!email) return res.status(400).json({ message: "Email is required" });

    const normalized = email.toLowerCase().trim();
    if (!project.invitedEmails.includes(normalized)) {
      project.invitedEmails.push(normalized);
      await project.save();
    }

    res.json({ message: "Invite stored", invitedEmails: project.invitedEmails });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  joinProject,
  inviteCollaborator,
};