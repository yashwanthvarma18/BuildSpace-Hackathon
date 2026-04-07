const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    techStack: [{ type: String }],
    lookingForRoles: [{ type: String }],
    tags: [{ type: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    collaborators: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    invitedEmails: [{ type: String }],
    status: {
      type: String,
      enum: ["looking_for_team", "in_progress", "completed"],
      default: "looking_for_team"
    },
    repositoryUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
