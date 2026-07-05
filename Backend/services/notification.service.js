const notificationModel = require("../models/notification.model");
const { getIO } = require("./socket.service");

//Send notification
module.exports.sendNotification = async (userId, message) =>{
    const notification = await notificationModel.create({
        user: userId,
        message,
    });

    try{
        const io = getIO();
        io.to(userId.toString()).emit("notification", notification);
    } catch (err) {
        console.log("Socket not initialized");
    }

    return notification;
};

//Get notification
const getNotifications = async (userId) => {
    return await notificationModel.find({ user: userId })
    .sort({ createdAt: -1 });
};

module.exports.getNotifications = getNotifications;
module.exports.getNotification = getNotifications;

// Notify helpers (no-op safe)
module.exports.notifyNewMessage = async ({ receiver, message = "New message" }) => {
    if (!receiver) return null;
    return await module.exports.sendNotification(receiver, message);
};

module.exports.notifyNewReview = async ({ vendor, message = "New review" }) => {
    if (!vendor) return null;
    return await module.exports.sendNotification(vendor, message);
};
