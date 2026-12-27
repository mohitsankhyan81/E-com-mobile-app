import express from "express"
import { adminlogin, adminlogout, adminregister, getadminprofile } from "../controller/admin_controller.js";
import { adminauthentication } from "../middleware/admin_middleware.js";

const adminrouter =express.Router();

adminrouter.post("/register",adminregister);
adminrouter.post("/login",adminlogin);
adminrouter.get("/logout",adminauthentication,adminlogout);
adminrouter.get("/getadminprofile",adminauthentication,getadminprofile);
export default adminrouter