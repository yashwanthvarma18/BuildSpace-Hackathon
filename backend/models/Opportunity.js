const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["teammate", "role", "hackathon", "opensource"],
      default: "teammate"
    },
    description: { type: String, required: true },
    deadline: { type: String, default: "Rolling" },
    skills: [{ type: String }],
    contactUrl: { type: String, default: "" },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    location: { type: String, default: "Remote" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Opportunity", opportunitySchema);
