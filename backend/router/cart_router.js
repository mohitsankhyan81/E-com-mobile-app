
import express from "express";
import {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart,
    clearCart
} from "../controller/cart_controller.js";
import { authentication } from "../middleware/user_middleware.js";



const cartrouter = express.Router();

cartrouter.post("/add",authentication, addToCart);

cartrouter.get("/", authentication, getCart);

// Update Product Quantity
cartrouter.put("/update", authentication, updateCartQuantity);

// Remove Single Product
cartrouter.delete("/remove/:productId", authentication, removeFromCart);

// Clear Complete Cart
cartrouter.delete("/clear", authentication, clearCart);
export default cartrouter;
