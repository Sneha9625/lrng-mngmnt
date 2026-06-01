const express = require("express");
const router = express.Router();
const { registerUser, verifyOTP, loginUser } = require("../controllers/authController");
router.post("/register", registerUser);
router.post("/verify-otp", verifyOTP);
router.post("/login", loginUser);
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/profile", authMiddleware, (req, res) => {
  res.json(req.user);
});

router.get(
  "/instructor-dashboard", authMiddleware, roleMiddleware("admin"), (req, res) => {
    res.json({
      message: "Welcome admin"
    });
  }
);

module.exports = router;