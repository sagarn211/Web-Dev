const userService = require("../services/user.service");

module.exports.createUser = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json({ success: true, data: user });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

module.exports.getUser = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : req.params.id;
        const user = await userService.getUserById(userId);
        res.status(200).json({ success: true, data: user });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

module.exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : req.params.id;
        const user = await userService.updateProfile(userId, req.body);
        res.status(200).json({ success: true, data: user });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
