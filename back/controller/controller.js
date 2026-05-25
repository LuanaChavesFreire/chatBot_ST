import user from "../models/user.js";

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

    
}

export default UserController;
