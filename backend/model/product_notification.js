import mongoose from "mongoose";

const notificationSchema=new mongoose.Schema({
    notificationTitle:{
        type:String,
        requird:true
    },
    notification_Descreption:{
        type:String,
        required:true
    }
},{timestamps:true})

export const Notify=mongoose.model("Notify",notificationSchema);