import { createUser, getUserByEmail, getUserByUsername } from "../models/users.js";
import { authentication, random } from "../helper/index.js"; 

export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if(!email || !password) {
            return res.sendStatus(400);
        }

        const user = await getUserByEmail(email).select("+authentication.salt +authentication.password");

        if (!user || !user.authentication || !user.authentication.salt || !user.authentication.password) {
            return res.sendStatus(400);
        }
        
        const expectedHash = authentication(user.authentication.salt, password);

        if(user.authentication.password !== expectedHash) {
            return res.sendStatus(403); 
        }

        const salt = random();

        user.authentication.sessionToken = authentication(salt, user._id.toString());

        await user.save();

        res.cookie("SESSION-TOKEN", user.authentication.sessionToken, { domain: "localhost", path: "/" });

        return res.status(200).json(user).end();
        
    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
}

export const register = async (req, res) => {
    try {
        const { first_name, last_name, email, password, username } = req.body;

        if(!first_name || !last_name || !email || !password || !username) {
            return res.sendStatus(400);
        }

        const existingEmail = await getUserByEmail(email);
        const existingUsername = await getUserByUsername(username);

        if(existingEmail || existingUsername) {
            return res.sendStatus(400);
        }

        const salt = random();

        const user = await createUser({
            first_name, 
            last_name,
            email,
            username,
            authentication: {
                salt,
                password: authentication(salt, password)
            }
        });

        return res.status(200).json(user).end();

    } catch (error) {
        console.log(error);
        return res.sendStatus(400);
    }
};