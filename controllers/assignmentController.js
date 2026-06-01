const Assignment = require("../models/Assignment");

const createAssignment = async (req, res) => {
  try {
    const { title, course } = req.body;

    const assignment = await Assignment.create({
      title,
      course,
      fileUrl: req.file.path
    });

    res.status(201).json({
      message: "Assignment created",
      assignment
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { createAssignment };