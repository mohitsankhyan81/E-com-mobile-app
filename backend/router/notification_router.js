import express from "express"
import { createNotification, getallnotification } from "../controller/notification_contorller.js";

const notificationRouter=express.Router();

notificationRouter.post("/createNotifaction",createNotification);
notificationRouter.get("/getallnotification",getallnotification);

export default notificationRouter;