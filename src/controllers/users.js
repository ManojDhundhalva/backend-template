import { getUsers, deleteUserById, getUserById } from "../models/users.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await getUsers();
        return res.status(200).json(users);
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
};

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const deleteUser = await deleteUserById(id);

        return res.status(200).json(deleteUser);
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
};

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { first_name, last_name } = req.body;

        if(!first_name || !last_name) {
            return res.sendStatus(400);
        }

        const user = await getUserById(id);

        if (!user) {
            return res.sendStatus(404);
        }

        user.first_name = first_name;
        user.last_name = last_name;

        await user.save();

        return res.status(200).json(user);
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}; 