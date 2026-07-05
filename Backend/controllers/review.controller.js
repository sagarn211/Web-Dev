const reviewService = require("../services/review.service");

module.exports.createReview = async (req, res) => {
    try {
        const review = await reviewService.createReview(req.body);
        res.status(201).json({ success: true, data: review });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

module.exports.getReviews = async (req, res) => {
    try {
        const reviews = await reviewService.getReviews(req.params.userId);
        res.status(200).json({ success: true, data: reviews });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};