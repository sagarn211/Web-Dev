const planModel = require('../models/plan.model');

//Create Plan
module.exports.createPlan = async (data) => {
    const { userId, ...planData } = data || {};
    if (!userId) {
        throw new Error("User ID is required");
    }
    return await planModel.create({
        ...planData,
        createdBy: userId,
        participants: [userId],
    });
};

//Get Plans
module.exports.getPlans = async (filters = {}) =>{
    return await planModel.find(filters)
    .populate("createdBy", "phone")
    .sort({ createdAt: -1 });
};

//Join Plan
module.exports.joinPlan = async (planId, userId) => {
    const plan = await planModel.findById(planId);

    if(!plan) {
        throw new Error("Plan not found ");
    }

    if(!plan.participants.includes(userId)) {
        plan.participants.push(userId);
        await plan.save();
    }

    return plan;
}

// Backward-compatible aliases
module.exports.creatPlan = module.exports.createPlan;
module.exports.joinPlsn = module.exports.joinPlan;
