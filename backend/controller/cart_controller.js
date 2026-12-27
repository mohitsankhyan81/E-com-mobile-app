
import { Cart } from "../model/cart_model.js";
import { Product } from "../model/product_model.js";

// Common function: Cart data with total calculation
export const getCartDetails = async (userId) => {
  const cart = await Cart.findOne({ user: userId })
    .populate("items.product");

  if (!cart) {
    return {
      items: [],
      totalItems: 0,
      subtotal: 0,
      deliveryCharge: 0,
      grandTotal: 0,
    };
  }

  let subtotal = 0;
  let totalItems = 0;

  const items = cart.items
    .filter((item) => item.product)
    .map((item) => {
      const product = item.product;
      const price = Number(product.sellingcost);
      const itemTotal = price * item.quantity;

      subtotal += itemTotal;
      totalItems += item.quantity;

      return {
        product: product,
        quantity: item.quantity,
        price: price,
        itemTotal: itemTotal,
      };
    });

  const deliveryCharge = 0;

  return {
    _id: cart._id,
    items,
    totalItems,
    subtotal,
    deliveryCharge,
    grandTotal: subtotal + deliveryCharge,
  };
};


// 1. ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity = 1 } = req.body;

    const qty = Number(quantity);

    if (!productId || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID and quantity required",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const stock = Number(product.productquantity);

    if (stock < qty) {
      return res.status(400).json({
        success: false,
        message: "Not enough stock available",
      });
    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + qty;

      if (newQuantity > stock) {
        return res.status(400).json({
          success: false,
          message: `Only ${stock} products available`,
        });
      }

      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        product: productId,
        quantity: qty,
      });
    }

    await cart.save();

    const data = await getCartDetails(userId);

    return res.status(200).json({
      success: true,
      message: "Product added to cart",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 2. GET CART
export const getCart = async (req, res) => {
  try {
    const userId = req.user._id;

    const data = await getCartDetails(userId);

    return res.status(200).json({
      success: true,
      message: "Cart fetched successfully",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 3. UPDATE QUANTITY
export const updateCartQuantity = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    const qty = Number(quantity);

    if (!productId || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID and quantity required",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (qty > Number(product.productquantity)) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available stock",
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    item.quantity = qty;

    await cart.save();

    const data = await getCartDetails(userId);

    return res.status(200).json({
      success: true,
      message: "Quantity updated successfully",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 4. REMOVE PRODUCT FROM CART
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const oldLength = cart.items.length;

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    if (oldLength === cart.items.length) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    await cart.save();

    const data = await getCartDetails(userId);

    return res.status(200).json({
      success: true,
      message: "Product removed from cart",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 5. CLEAR CART
export const clearCart = async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is already empty",
      });
    }

    cart.items = [];

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: await getCartDetails(userId),
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
