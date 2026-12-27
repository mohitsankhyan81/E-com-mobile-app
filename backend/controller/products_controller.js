import { Product } from "../model/product_model.js";
import {v2 as cloudinary} from "cloudinary"

export const productdata=async(req,res)=>{
    try{
        if(!req.files || !req.files.productImage){
            return res.status(400).json({message:"file not exist",success:false})
        }
        const {productImage}=req.files

        const allowedformat=["image/jpg","image/png","image/jpeg"];

        if(!allowedformat.includes(productImage.mimetype)){
            return res.status(400).json({message:"message file type is not allowed",success:false})
        }

        const {productname,productBrand,productdescription,productcost,sellingcost,productquantity,productRating}=req.body

        if(!productname || !productBrand || !productdescription || !productcost || !sellingcost ){
            return res.status(400).json({message:"fill all important fields",success:false});
        }

        const cloudinaryres=await cloudinary.uploader.upload(
            productImage.tempFilePath
        )

        const productdata=await Product.create({productname,productBrand,productdescription,productImage:{
            public_id:cloudinaryres.public_id,
            url:cloudinaryres.url
        },productcost,sellingcost,productquantity,productRating})

        return res.status(200).json({message:"product data created",success:true,productdata:productdata})
    }
    catch(error){
        return res.status(500).json({message:error.message,success:false})
    }
}

export const getproductdata=async(req,res)=>{
    try{
        const data=await Product.find({});
        console.log(data);
        return res.status(200).json({message:"product data fetch Succesfully",data:data,success:true});
    }
    catch(error){
        return res.status(500).json({message:error.message,success:false})
    }
}

export const getproductbyid=async(req,res)=>{
    try{
        const {id}=req.params;

        if(!id){
            return res.status(400).json({message:"product id not found",success:false});
        }

        const {data}=await Product.findById(id);

        // if(!data){
        //     return res.status(400).json({message:"enable to find the product data",success:false});
        // }

        return res.status(200).json({message:"product data get successfully",success:true,data:data});
    }
    catch(error){
        return res.status(500).json({message:error.message,success:false})
    }
}
