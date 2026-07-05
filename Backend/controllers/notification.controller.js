const notificationService = require("../services/notification.service");

module.exports.sendNotification = async (req, res) => {
    try {
        const { userId, message } = req.body;
        const result = await notificationService.sendNotification(userId, message);
        res.status(200).json({ success: true, data: result });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

module.exports.getNotifications = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : req.params.userId;
        const result = await notificationService.getNotifications(userId);
        res.status(200).json({ success: true, data: result });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
