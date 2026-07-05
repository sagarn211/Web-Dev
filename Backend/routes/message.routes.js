const express = require("express");
const router = express.Router();

const messageController = require("../controllers/message.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// All protected
router.post("/", authMiddleware, messageController.sendMessage);
router.get("/:chatId", authMiddleware, messageController.getMessages);

module.exports = router;