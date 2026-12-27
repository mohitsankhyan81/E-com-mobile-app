import mongoose from "mongoose";

const productSchema=({
    productname:{
        type:String,
        required:true
    },
    productBrand:{
        type:String,
        requird:true
    },
    productdescription:{
        type:String,
        required:true,
    },
    productImage:{
        public_id:{
            type:String,
            required:true
        },
        url:{
            type:String,
            required:true
        }
    }, 
    productcost:{
        type:String,
        required:true
    },
    sellingcost:{
        type:String,
        required:true
    },
    productquantity:{
        type:String,
    },
    productRating:{
        type:String
    },

})

export const Product=mongoose.model("Product",productSchema);