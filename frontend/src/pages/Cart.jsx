import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../component/navbar.jsx";

const Cart = () => {
    const [cartdata, setcartdata] = useState([]);
    const [summary, setsummary] = useState({
        totalItems: 0,
        subtotal: 0,
        deliveryCharge: 0,
        grandTotal: 0
    });

    const [loading, setloading] = useState(true);
    const [updating, setupdating] = useState(null);

    const fetchCart = useCallback(async () => {
        try {
            const response = await axios.get(
                "https://e-com-mobile-app.onrender.com/api/cart",
                { withCredentials: true }
            );

            if (response.data.success) {
                const cart = response.data.data;

                setcartdata(cart.items || []);
                setsummary({
                    totalItems: cart.totalItems || 0,
                    subtotal: cart.subtotal || 0,
                    deliveryCharge: cart.deliveryCharge || 0,
                    grandTotal: cart.grandTotal || 0
                });
            }
        } catch (error) {
            console.log("Cart Error:", error.response?.data || error.message);
        } finally {
            setloading(false);
        }
    }, []);

    useEffect(() => {
        fetchCart();

        window.addEventListener("cartUpdated", fetchCart);

        return () => {
            window.removeEventListener("cartUpdated", fetchCart);
        };
    }, [fetchCart]);

    const handleQuantity = async (productId, quantity) => {
        if (quantity < 1) return;

        try {
            setupdating(productId);

            const response = await axios.put(
                "https://e-com-mobile-app.onrender.com/api/cart/update",
                { productId, quantity },
                { withCredentials: true }
            );

            if (response.data.success) {
                await fetchCart();
            }
        } catch (error) {
            console.log("Quantity Error:", error.response?.data || error.message);
        } finally {
            setupdating(null);
        }
    };

    const handleRemove = async (productId) => {
        try {
            setupdating(productId);

            const response = await axios.delete(
                `https://e-com-mobile-app.onrender.com/api/cart/remove/${productId}`,
                { withCredentials: true }
            );

            if (response.data.success) {
                await fetchCart();
            }
        } catch (error) {
            console.log("Remove Error:", error.response?.data || error.message);
        } finally {
            setupdating(null);
        }
    };

    const formatPrice = (price) =>
        Number(price || 0).toLocaleString("en-IN");

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-[#f8f9fb] flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-9 h-9 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
                        <p className="text-sm text-gray-500">Loading your cart...</p>
                    </div>
                </div>
            </>
        );
    }

    if (cartdata.length === 0) {
        return (
            <>
                <Navbar />
                <section className="min-h-[85vh] bg-[#f8f9fb] flex items-center justify-center px-5">
                    <div className="max-w-md w-full bg-white border border-gray-100 rounded-3xl p-10 text-center shadow-sm">
                        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
                            <i className="ri-shopping-bag-3-line text-4xl text-gray-400" />
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900 mt-6">
                            Your Cart is Empty
                        </h1>

                        <p className="text-sm text-gray-500 mt-2">
                            Looks like you haven't added anything to your cart yet.
                        </p>

                        <Link
                            to="/product"
                            className="inline-flex items-center justify-center gap-2 mt-7 bg-gray-900 hover:bg-black text-white px-7 py-3.5 rounded-xl text-sm font-semibold transition"
                        >
                            Explore Products
                            <i className="ri-arrow-right-line" />
                        </Link>
                    </div>
                </section>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-[#f8f9fb] px-4 md:px-8 py-8 md:py-12">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-9">
                        <div>
                            <p className="text-[11px] uppercase tracking-[3px] text-gray-400 font-semibold mb-2">
                                Your Selection
                            </p>

                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                                Shopping Cart
                            </h1>

                            <p className="text-sm text-gray-500 mt-2">
                                Review your items before checkout.
                            </p>
                        </div>

                        <Link
                            to="/product"
                            className="text-sm font-semibold text-gray-700 hover:text-black flex items-center gap-2"
                        >
                            <i className="ri-arrow-left-line" />
                            Continue Shopping
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">

                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">

                            <div className="flex items-center justify-between px-1 mb-2">
                                <h2 className="font-semibold text-gray-900">
                                    Cart Items
                                </h2>

                                <span className="text-xs text-gray-500">
                                    {summary.totalItems} items
                                </span>
                            </div>

                            {cartdata.map((item) => {
                                const product = item.product;
                                const productId = product._id;

                                const originalPrice = Number(product.productcost || 0);
                                const sellingPrice = Number(item.price || 0);

                                const discount = originalPrice > 0
                                    ? Math.round(
                                        ((originalPrice - sellingPrice) / originalPrice) * 100
                                    )
                                    : 0;

                                return (
                                    <div
                                        key={productId}
                                        className="bg-white border border-gray-100 rounded-2xl p-4 md:p-5 hover:shadow-md transition duration-300"
                                    >
                                        <div className="flex gap-4 md:gap-6">

                                            {/* Product Image */}
                                            <div className="w-28 h-32 sm:w-36 sm:h-36 shrink-0 bg-[#f5f6f8] rounded-xl flex items-center justify-center p-3">
                                                <img
                                                    src={product.productImage?.url}
                                                    alt={product.productname}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex-1 min-w-0">

                                                <div className="flex justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-semibold">
                                                            {product.productBrand}
                                                        </p>

                                                        <h3 className="text-base md:text-lg font-bold text-gray-900 mt-1 line-clamp-1">
                                                            {product.productname}
                                                        </h3>

                                                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                                            {product.productdescription}
                                                        </p>
                                                    </div>

                                                    <button
                                                        onClick={() => handleRemove(productId)}
                                                        disabled={updating === productId}
                                                        className="w-9 h-9 shrink-0 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition disabled:opacity-40"
                                                        title="Remove product"
                                                    >
                                                        <i className="ri-delete-bin-line text-lg" />
                                                    </button>
                                                </div>

                                                <div className="flex flex-wrap items-end justify-between gap-3 mt-5">

                                                    <div>
                                                        <div className="flex items-center flex-wrap gap-2">
                                                            <span className="text-lg md:text-xl font-bold text-gray-900">
                                                                ₹{formatPrice(sellingPrice)}
                                                            </span>

                                                            {originalPrice > sellingPrice && (
                                                                <span className="text-xs text-gray-400 line-through">
                                                                    ₹{formatPrice(originalPrice)}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {discount > 0 && (
                                                            <p className="text-[11px] text-green-600 font-semibold mt-1">
                                                                {discount}% OFF
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                                        <button
                                                            onClick={() =>
                                                                handleQuantity(productId, item.quantity - 1)
                                                            }
                                                            disabled={
                                                                updating === productId ||
                                                                item.quantity <= 1
                                                            }
                                                            className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition"
                                                        >
                                                            <i className="ri-subtract-line" />
                                                        </button>

                                                        <span className="w-10 text-center text-sm font-semibold">
                                                            {updating === productId ? "..." : item.quantity}
                                                        </span>

                                                        <button
                                                            onClick={() =>
                                                                handleQuantity(productId, item.quantity + 1)
                                                            }
                                                            disabled={updating === productId}
                                                            className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition"
                                                        >
                                                            <i className="ri-add-line" />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="border-t border-gray-100 mt-4 pt-3 flex justify-between items-center">
                                                    <span className="text-xs text-gray-400">
                                                        Item Total
                                                    </span>

                                                    <span className="text-sm font-bold text-gray-900">
                                                        ₹{formatPrice(item.itemTotal ?? sellingPrice * item.quantity)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:sticky lg:top-24">
                            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm">

                                <h2 className="text-lg font-bold text-gray-900">
                                    Order Summary
                                </h2>

                                <p className="text-xs text-gray-400 mt-1 mb-6">
                                    Price details for your order
                                </p>

                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Total Items</span>
                                        <span className="font-semibold text-gray-900">
                                            {summary.totalItems}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Subtotal</span>
                                        <span className="font-semibold text-gray-900">
                                            ₹{formatPrice(summary.subtotal)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Delivery Charge</span>
                                        <span className="font-semibold text-green-600">
                                            {summary.deliveryCharge === 0
                                                ? "Free"
                                                : `₹${formatPrice(summary.deliveryCharge)}`}
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t border-dashed border-gray-200 my-6" />

                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-gray-900">
                                        Grand Total
                                    </span>

                                    <span className="text-2xl font-bold text-gray-900">
                                        ₹{formatPrice(summary.grandTotal)}
                                    </span>
                                </div>

                                <button
                                    onClick={() => {
                                        console.log("Proceed to checkout");
                                    }}
                                    className="w-full mt-7 bg-gray-900 hover:bg-black text-white py-3.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2"
                                >
                                    Proceed to Checkout
                                    <i className="ri-arrow-right-line" />
                                </button>

                                <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-400">
                                    <i className="ri-shield-check-line text-base" />
                                    Secure shopping experience
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default Cart;
