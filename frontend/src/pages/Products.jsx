import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserProvider.jsx";
import { useAuth } from "../context/AuthProvider.jsx";
import Navbar from "../component/navbar.jsx";

const Products = () => {
    const { productdata, loading } = useUser();
    const { role, authLoading } = useAuth();

    const navigate = useNavigate();

    const [addingProduct, setAddingProduct] = useState(null);

    const checkUserAuthentication = () => {
        if (authLoading) return false;

        if (!role) {
            navigate("/authprofile");
            return false;
        }

        if (role === "admin") {
            navigate("/admin/dashboard");
            return false;
        }

        return role === "user";
    };

    const handleAddToCart = async (product) => {
        if (!checkUserAuthentication()) return;

        try {
            setAddingProduct(product._id);

            const response = await axios.post(
                "https://e-com-mobile-app.onrender.com/api/cart/add",
                {
                    productId: product._id,
                    quantity: 1
                },
                {
                    withCredentials: true
                }
            );

            if (response.data.success) {
                window.dispatchEvent(new Event("cartUpdated"));
            }
        } catch (error) {
            if (error.response?.status === 401) {
                navigate("/authprofile");
            } else if (error.response?.status === 403) {
                navigate("/admin/dashboard");
            } else {
                console.error(
                    "Add to cart error:",
                    error.response?.data || error.message
                );
            }
        } finally {
            setAddingProduct(null);
        }
    };

    const handleBuyNow = (product) => {
        if (!checkUserAuthentication()) return;

        // Existing Buy Now action preserved for authenticated users.
        console.log("Buy Now:", product);
    };

    if (loading || authLoading) {
        return (
            <div className="flex justify-center py-10">
                <p className="text-gray-500">Loading Products...</p>
            </div>
        );
    }

    return (
        <>
            <Navbar />

            <section className="w-full bg-gray-50 px-3 pt-4 pb-24">

                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Our Products
                        </h2>

                        <p className="text-xs text-gray-500 mt-1">
                            Explore our latest collection
                        </p>
                    </div>

                    <span className="text-xs font-medium bg-white border px-3 py-2 rounded-full text-gray-600">
                        {productdata?.data?.length || 0} Products
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-3">

                    {productdata?.data?.map((item) => (

                        <div
                            key={item._id}
                            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
                        >

                            <div className="w-full aspect-[9/16] bg-gray-100 overflow-hidden">
                                <img
                                    src={item.productImage?.url}
                                    alt={item.productname}
                                    loading="lazy"
                                    className="w-full h-full object-contain p-2"
                                />
                            </div>

                            <div className="p-2.5">

                                <h3 className="text-sm font-bold text-gray-900 line-clamp-1">
                                    {item.productname}
                                </h3>

                                <p className="text-xs text-gray-500 mt-1 capitalize">
                                    {item.productBrand}
                                </p>

                                <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-4">
                                    {item.productdescription}
                                </p>

                                <div className="mt-3 flex flex-wrap items-center gap-1.5">

                                    <span className="text-base font-bold text-gray-900">
                                        ₹{Number(item.sellingcost).toLocaleString("en-IN")}
                                    </span>

                                    <span className="text-xs text-gray-400 line-through">
                                        ₹{Number(item.productcost).toLocaleString("en-IN")}
                                    </span>

                                </div>

                                <div className="grid grid-cols-2 gap-2 mt-3">

                                    <button
                                        onClick={() => handleAddToCart(item)}
                                        disabled={addingProduct === item._id || authLoading}
                                        className="py-2 px-1 rounded-lg border border-gray-900 text-gray-900 text-[11px] font-semibold active:scale-95 transition-all disabled:opacity-50"
                                    >
                                        {addingProduct === item._id
                                            ? "Adding..."
                                            : "Add to Cart"}
                                    </button>

                                    <button
                                        onClick={() => handleBuyNow(item)}
                                        disabled={authLoading}
                                        className="py-2 px-1 rounded-lg bg-gray-900 text-white text-[11px] font-semibold active:scale-95 transition-all"
                                    >
                                        Buy Now
                                    </button>

                                </div>

                            </div>
                        </div>

                    ))}

                </div>

                {!productdata?.data?.length && (
                    <div className="text-center py-10">
                        <p className="text-gray-500 text-sm">
                            No products available.
                        </p>
                    </div>
                )}

            </section>
        </>
    );
};

export default Products;