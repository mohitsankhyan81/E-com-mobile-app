
import { User } from "../model/user_model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Fill all credentials",
                success: false
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
                success: false
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const userdata = await User.create({
            name,
            email,
            password: hashpassword
        });

        const token = jwt.sign(
            { _id: userdata._id },
            process.env.jwt_token,
            { expiresIn: "7d" }
        );

        res.cookie("jwt", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            message: "User created successfully",
            success: true,
            userdata: {
                _id: userdata._id,
                name: userdata.name,
                email: userdata.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Fill all credentials",
                success: false
            });
        }

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        const checkpassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!checkpassword) {
            return res.status(401).json({
                message: "Incorrect password",
                success: false
            });
        }

        const token = jwt.sign(
            { _id: user._id },
            process.env.jwt_token,
            { expiresIn: "7d" }
        );

        res.cookie("jwt", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            message: "User login successfully",
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};

export const logout = async (req, res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        return res.status(200).json({
            message: "User logout successfully",
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};

export const getmyprofile=async(req,res)=>{
    try{
        const user=req.user;
        return res.status(200).json({message:"Get the user Profile",user:user})
    }
    catch(error){
        return res.status(500).json({message:error.message,success:true})
    }
}