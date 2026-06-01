const Course = require("../models/Course");

const createCourse = async (req, res) => {
  try {
    const { title, description } = req.body;

    const course = await Course.create({
      title,
      description,
      admin: req.user.id
    });

    res.status(201).json({
      message: "Course created",
      course
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


const getAllCourses = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    const courses = await Course.find({
      title: { $regex: search, $options: "i" }
    })
      .populate("admin", "name email")
      .skip(skip)
      .limit(limit);

    res.json({
      courses
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json({
      message: "Course updated",
      updatedCourse
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Course.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json({
      message: "Course deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { createCourse, getAllCourses, updateCourse, deleteCourse };