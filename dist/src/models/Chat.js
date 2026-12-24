"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const chatSchema = new mongoose_1.Schema({
    sender: { type: String, required: true },
    recipient: { type: String, required: true }, // add recipient
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
});
const Chat = mongoose_1.models.Chat || (0, mongoose_1.model)('Chat', chatSchema);
exports.default = Chat;
