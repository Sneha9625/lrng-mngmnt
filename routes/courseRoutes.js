const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const { createCourse, getAllCourses, updateCourse, deleteCourse } = require("../controllers/courseController");

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createCourse
);

router.get(
  "/all",
  authMiddleware,
  getAllCourses
);

router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateCourse
);

router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteCourse
);

module.exports = router;