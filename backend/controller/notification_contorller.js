import { Notify } from "../model/product_notification.js";

export const createNotification=async(req,res)=>{
    try{
        const {notificationTitle,notification_Descreption}=req.body

        if(!notificationTitle|| !notification_Descreption){
            return res.status(400).json({message:"Fill all the fields",success:false});
        }
        
        const data=await Notify.create({notificationTitle,notification_Descreption});
        
        return res.status(200).json({message:"Notification is created",data:data});
    }
    catch(error){
        return res.status(500).json({message:error.message,success:true})
    }
}

export const getallnotification=async(req,res)=>{
    try{
        const data=await Notify.find();
        return res.status(200).json({message:"All Notification Fetch",success:true,data:data})
    }
    catch(error){
        return res.status(400).json({error:error.message,success:false})
    }
}