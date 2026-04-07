const express = require("express");
const router = express.Router();
const { getOpportunities, createOpportunity, deleteOpportunity } = require("../controllers/opportunityController");
const { protect } = require("../middleware/authMiddleware");

router.route("/")
  .get(getOpportunities)
  .post(protect, createOpportunity);

router.delete("/:id", protect, deleteOpportunity);

module.exports = router;
