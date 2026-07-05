const express = require("express");
const router = express.Router();

const notificationController = require("../controllers/notification.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Protected
router.get("/", authMiddleware, notificationController.getNotifications);
router.post("/", authMiddleware, notificationController.sendNotification);

module.exports = router;