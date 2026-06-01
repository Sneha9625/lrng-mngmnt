const express = require("express");

const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
app.use(express.json());
const morgan = require("morgan");
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("server is running");
});


const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const courseRoutes = require("./routes/courseRoutes");
app.use("/api/course", courseRoutes);
const assignmentRoutes = require("./routes/assignmentRoutes");
app.use("/api/assignment", assignmentRoutes);


app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);

  res.status(500).json({
    message: err.message || "Something went wrong"
  });
});


connectDB();

app.listen(process.env.PORT, () => {
    console.log(("srver"));
});