import express from "express"
import { getproductbyid, getproductdata, productdata } from "../controller/products_controller.js";

const productrouter=express.Router();

productrouter.post("/createproduct",productdata);
productrouter.get("/fetchproductdata",getproductdata);
productrouter.get("/fetchproduct/:id",getproductbyid);
export default productrouter