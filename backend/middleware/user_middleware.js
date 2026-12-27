import jwt from "jsonwebtoken";
import { User } from "../model/user_model.js";

export const authentication = async (req, res, next) => {
    try {
        const token = req.cookies?.jwt;

        if (!token) {
            return res.status(401).json({
                message: "Token not found. Please login first",
                success: false
            });
        }
        console.log(token)

        const jwttoken = process.env.jwt_token;

        const decode = jwt.verify(token, jwttoken);

        console.log(decode);

        const user = await User.findById(decode._id);

        if (!user) {
            return res.status(400).json({
                message: error.message,
                success: false
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            message: error.message,
            success: false
        });
    }
};