const Message = require("../models/message.model");
const notificationService = require('./notification.service');

//Send Message 
module.exports.sendMessage = async ({ planId, sender, text, receiver }) => {
    if(!planId || !sender || !text){
        throw new Error("All fields are required");
    }

    const message = await Message.create({
        planId,
        sender,
        text
    });

    //Notification
    if (receiver) {
        await notificationService.notifyNewMessage({
            receiver,
            message: "New message"
        });
    }

  return message;
};

//Get messages for a plan/chat
module.exports.getMessages = async (planId) =>{
    return await Message.find({ planId }).sort({ createdAt: 1 });
};
