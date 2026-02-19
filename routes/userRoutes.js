const express = require("express");
const router = express.Router();

const { register, login, getProfile } = require("../controllers/userController");

const auth = require("../middleware/authMiddleware");

const {
  validateRegister,
  validateLogin
} = require("../middleware/validation");

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.get("/profile", auth, getProfile);

module.exports = router;