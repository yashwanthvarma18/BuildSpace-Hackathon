const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getMe, updateMe, getPublicProfile } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);
router.get("/:id", getPublicProfile);

module.exports = router;
