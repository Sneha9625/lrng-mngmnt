const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const { createAssignment } = require("../controllers/assignmentController");
console.log("assignment route loaded")
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("file"),
  createAssignment
);

module.exports = router;