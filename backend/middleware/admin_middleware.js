import { Admin } from "../model/admin_model.js";
import jwt from "jsonwebtoken";

export const adminauthentication = async (req, res, next) => {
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

        const admin = await Admin.findById(decode._id);

        if (!admin) {
            return res.status(400).json({
                message: error.message,
                success: false
            });
        }

        req.admin = admin;

        next();

    } catch (error) {
        return res.status(401).json({
            message: error.message,
            success: false
        });
    }
};