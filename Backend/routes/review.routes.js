const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/review.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Protected
router.post("/", authMiddleware, reviewController.createReview);

// Public (or protected depending on design)
router.get("/:userId", reviewController.getReviews);

module.exports = router;