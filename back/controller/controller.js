import user from "../models/user.js";
import Message from "../models/message.js";
import { model, SYSTEM_PROMPT } from "../config/gemini.js";

class UserController {
    static async showUsers(req, res) {
        try {
            const showUsers = await user.find({});
            res.status(200).json(showUsers);
        }
        catch (error) {
            res.status(500).json({ message: `${error.message} - request failed` });
        }
    }

    static async register(req, res) {
        try {
            const { username, email, password } = req.body;

            const userExists = await user.findOne({ email });
            if (userExists) {
                return res.status(200).json({ success: false });
            }

            const newUser = new user({
                username,
                email,
                password
            });

            await newUser.save();
            res.status(200).json({ success: true, user: { id: newUser._id, username, email } });

        } catch (error) {
            res.status(200).json({ success: false });
        }
    }

    static async login(req, res) {
        try {
            const { email, password } = req.body;

            const userData = await user.findOne({ email, password });
            
            if (userData) {
                res.status(200).json({ success: true, user: { id: userData._id, username: userData.username, email: userData.email } });
            } else {
                res.status(200).json({ success: false });
            }

        } catch (error) {
            res.status(200).json({ success: false });
        }
    }

    static async getHistory(req, res) {
        try {
            const { userId } = req.params;

            const messages = await Message.find({ user: userId })
                .sort({ createdAt: 1 });

            res.status(200).json({ success: true, messages });

        } catch (error) {
            console.error("Erro ao buscar histórico:", error.message);
            res.status(200).json({ success: false, messages: [] });
        }
    }

    static async sendMessage(req, res) {
        try {
            const { message, conversationId, userId } = req.body;

            if (!message) {
                return res.status(200).json({ success: false });
            }

            const userMessage = new Message({
                conversationId,
                user: userId,
                role: "user",
                content: message
            });

            await userMessage.save();

            const result = await model.generateContent({
                model: "gemini-3.5-flash",
                contents: [{
                    role: "user",
                    parts: [{ text: message }]
                }],
                systemInstruction: SYSTEM_PROMPT
            });

            const reply = result.candidates[0].content.parts[0].text.trim();

            const modelMessage = new Message({
                conversationId,
                user: userId,
                role: "model",
                content: reply
            });

            await modelMessage.save();

            res.status(200).json({ success: true, reply, conversationId });

        } catch (error) {
            console.error("Erro ao processar mensagem:", error.message);
            res.status(200).json({ success: false, error: error.message });
        }
    }
}

export default UserController;
