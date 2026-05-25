import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        conversationId: { type: String, required: true },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        role: { type: String, enum: ["user", "model"], required: true },
        content: { type: String, required: true },
    },
    { timestamps: true, collection: 'messages' },
);

const Message = mongoose.model("Messages", messageSchema);

export default Message;
