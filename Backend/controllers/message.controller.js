const messageService = require("../services/message.service");

module.exports.sendMessage = async (req, res) => {
    try {
        const message = await messageService.sendMessage(req.body);
        res.status(201).json({ success: true, data: message });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

module.exports.getMessages = async (req, res) => {
    try {
        const messages = await messageService.getMessages(req.params.chatId);
        res.status(200).json({ success: true, data: messages });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};