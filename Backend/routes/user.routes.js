const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Protected routes
router.get("/me", authMiddleware, userController.getUser);
router.put("/me", authMiddleware, userController.updateProfile);

// Public
router.get("/:id", userController.getUser);

module.exports = router;