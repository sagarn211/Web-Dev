const planService = require("../services/plan.service");

module.exports.createPlan = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : req.body.userId;
        const plan = await planService.createPlan({ userId, ...req.body });
        res.status(201).json({ success: true, data: plan });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

module.exports.getPlans = async (req, res) => {
    try {
        const plans = await planService.getPlans();
        res.status(200).json({ success: true, data: plans });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
