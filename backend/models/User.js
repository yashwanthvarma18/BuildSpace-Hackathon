const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    bio: { type: String, default: "" },
    skills: [{ type: String }],
    interests: [{ type: String }],
    githubUrl: { type: String, default: "" },
    portfolioUrl: { type: String, default: "" },
    location: { type: String, default: "" },
    role: {
      type: String,
      enum: ["student", "recruiter", "mentor"],
      default: "student"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
