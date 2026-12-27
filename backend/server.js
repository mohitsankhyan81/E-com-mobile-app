import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import userrouter from "./router/user_router.js";
import cors from "cors"
import adminrouter from "./router/admin_router.js";
import productrouter from "./router/product_router.js";
import fileUpload from "express-fileupload";
import {v2 as cloudinary} from "cloudinary"
import cookieParser from "cookie-parser";
import notificationRouter from "./router/notification_router.js";
import cartrouter from "./router/cart_router.js"

dotenv.config();
const app=express();
const port=process.env.PORT;
const mongo_uri=process.env.MONGO_URI;
const frontend=process.env.FRONTEND;
app.use(cors({
    origin:frontend,
    credentials:true
}))
app.use(express.json());
app.use(cookieParser());
app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:"/tmp/"
}))
const connectdb=async()=>{
    try{
        await mongoose.connect(mongo_uri)
        console.log("database connected");
    }
    catch(error){
        console.log("error in the mongo db");
    }
}

connectdb();

cloudinary.config({
    cloud_name:process.env.cloudinary_name,
    api_key:process.env.cloudinary_api_key,
    api_secret:process.env.cloudinary_secret_api_key
})
app.use("/api/user",userrouter)
app.use("/api/admin",adminrouter,productrouter)
app.use("/api/notify",notificationRouter);
app.use("/api/cart", cartrouter);
app.listen(port,()=>{
    console.log(`https://localhost:${port}`);
})