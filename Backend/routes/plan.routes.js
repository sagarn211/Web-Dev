const express = require("express");
const router = express.Router();

const planController = require("../controllers/plan.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Protected
router.post("/", authMiddleware, planController.createPlan);

// Public
router.get("/", planController.getPlans);

module.exports = router;