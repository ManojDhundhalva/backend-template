import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
    {
        first_name: { type: String, required: true },
        last_name: { type: String, required: true },
        username: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        authentication: {
            password: { type: String, required: true, select: false },
            salt: { type: String, select: false },
            sessionToken: { type: String, select: false },
        }
    },
    { timestamps: true }
);

export const UserModel = mongoose.model("User", userSchema);

export const getUsers = () => UserModel.find();
export const getUserById = (id) => UserModel.findById(id);
export const getUserByEmail = (email) => UserModel.findOne({ email });
export const getUserByUsername = (username) => UserModel.findOne({ username });
export const getUserBySessionToken = (sessionToken) => UserModel.findOne({ "authentication.sessionToken": sessionToken });
export const createUser = (values) => new UserModel(values).save().then((user) => user.toObject());
export const deleteUserById = (id) => UserModel.findOneAndDelete({ _id: id });
export const updateUserById = (id, values) => UserModel.findOneAndUpdate({ _id: id }, values);
