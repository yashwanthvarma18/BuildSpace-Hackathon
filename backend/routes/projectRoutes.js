const express = require("express");
const router = express.Router();
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  joinProject,
  inviteCollaborator
} = require("../controllers/projectController");
const { protect } = require("../middleware/authMiddleware");

router.route("/")
  .get(getProjects)
  .post(protect, createProject);

router.route("/:id")
  .get(getProjectById)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

router.post("/:id/join", protect, joinProject);
router.post("/:id/invite", protect, inviteCollaborator);

module.exports = router;
