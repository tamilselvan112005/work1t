const express = require("express");
const router = express.Router();

const {
  verifyToken,
  allowRoles
} = require("../middleware/authMiddleware");

// Student Route
router.get(
  "/student",
  verifyToken,
  allowRoles("student"),
  (req, res) => {
    res.json({ message: "Welcome Student!" });
  }
);

// Mentor Route
router.get(
  "/mentor",
  verifyToken,
  allowRoles("mentor"),
  (req, res) => {
    res.json({ message: "Welcome Mentor!" });
  }
);

// HOD Route
router.get(
  "/hod",
  verifyToken,
  allowRoles("hod"),
  (req, res) => {
    res.json({ message: "Welcome HOD!" });
  }
);

module.exports = router;
