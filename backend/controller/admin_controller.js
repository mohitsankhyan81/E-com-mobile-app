
import { Admin } from "../model/admin_model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const adminregister = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Fill all credentials",
                success: false
            });
        }

        const admin = await Admin.findOne({ email });

        if (admin) {
            return res.status(400).json({
                message: "Admin already exists",
                success: false
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        // First create admin
        const data = await Admin.create({
            name,
            email,
            password: hashpassword
        });

        // Then generate token
        const token = jwt.sign(
            { _id: data._id },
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
            message: "Admin registered successfully",
            success: true,
            data: {
                _id: data._id,
                name: data.name,
                email: data.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// ADMIN LOGIN
export const adminlogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Fill all credentials",
                success: false
            });
        }

        const admin = await Admin.findOne({ email }).select("+password");

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found",
                success: false
            });
        }

        const checkpassword = await bcrypt.compare(
            password,
            admin.password
        );

        if (!checkpassword) {
            return res.status(401).json({
                message: "Incorrect password",
                success: false
            });
        }

        const token = jwt.sign(
            { _id: admin._id },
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
            message: "Admin login successfully",
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};

export const adminlogout=async(req,res)=>{
    try{
        res.clearCookie("jwt", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });
        return res.status(200).json({message:"Admin Logout Successfully",success:true});
    }
    catch(error){
        return res.status(500).json({message:error.message,success:false})
    }
}

export const getadminprofile=async(req,res)=>{
    try{
        const admin=req.admin
        return res.status(200).json({message:"Admin data fetch success",success:true,admin:admin})
    }
    catch(error){
        return res.status(500).json({messagee:error.message,success:false})
    }
}
