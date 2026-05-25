import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true }
}, { versionKey: false, collection: 'userData' });

const User = mongoose.model("User", userSchema);

export default User;