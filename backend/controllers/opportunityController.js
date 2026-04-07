const Opportunity = require("../models/Opportunity");
const Notification = require("../models/Notification");

const getOpportunities = async (req, res) => {
  try {
    const { q = "", type = "", skill = "", sort = "recent" } = req.query;

    const filter = {};
    if (type) filter.type = type;
    if (skill) filter.skills = { $in: [new RegExp(skill, "i")] };
    if (q) {
      filter.$or = [
        { title: new RegExp(q, "i") },
        { organization: new RegExp(q, "i") },
        { description: new RegExp(q, "i") },
        { skills: { $in: [new RegExp(q, "i")] } }
      ];
    }

    const sortOption = sort === "deadline" ? { deadline: 1, createdAt: -1 } : { createdAt: -1 };

    const opportunities = await Opportunity.find(filter)
      .populate("postedBy", "name email role")
      .sort(sortOption);

    res.json(opportunities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createOpportunity = async (req, res) => {
  try {
    const {
      title,
      organization,
      type = "teammate",
      description,
      deadline = "Rolling",
      skills = [],
      contactUrl = "",
      location = "Remote"
    } = req.body;

    if (!title || !organization || !description) {
      return res.status(400).json({ message: "Title, organization and description are required" });
    }

    const opportunity = await Opportunity.create({
      title,
      organization,
      type,
      description,
      deadline,
      skills,
      contactUrl,
      location,
      postedBy: req.user._id
    });

    await Notification.create({
      user: req.user._id,
      type: "opportunity",
      message: `You posted "${opportunity.title}"`,
      link: `/opportunities`
    });

    if (req.io) {
      req.io.emit("opportunity:created", opportunity);
    }

    res.status(201).json(opportunity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) return res.status(404).json({ message: "Opportunity not found" });

    const isOwner = opportunity.postedBy.toString() === req.user._id.toString();
    if (!isOwner) return res.status(403).json({ message: "Only the poster can delete this opportunity" });

    await opportunity.deleteOne();
    res.json({ message: "Opportunity deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOpportunities,
  createOpportunity,
  deleteOpportunity
};
