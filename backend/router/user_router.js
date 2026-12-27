import express from "express"
import { getmyprofile, login, logout, register } from "../controller/user_controller.js";
import { authentication } from "../middleware/user_middleware.js";
import { getproductdata } from "../controller/products_controller.js";

const userrouter=express();

userrouter.post("/register",register);
userrouter.post("/login",login);
userrouter.get("/logout",authentication,logout)
userrouter.get("/getmyprofile",authentication,getmyprofile);
userrouter.get("/fetchproductdata",getproductdata);
export default userrouter;
