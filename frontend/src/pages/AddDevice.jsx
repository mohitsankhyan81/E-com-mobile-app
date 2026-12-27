import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const AddDevice = () => {

    const [productname, setproductname] = useState("")
    const [productBrand, setproductbrand] = useState("")
    const [productdescription, setproductdescription] = useState("")
    const [productImage, setproductimage] = useState(null)
    const [productcost, setproductcost] = useState("")
    const [sellingcost, setsellingcost] = useState("")
    const [productquantity, setproductquantity] = useState("")
    const [productRating, setproductrating] = useState("")

    const navigator = useNavigate()

    const handleAddDevice = async (e) => {
        e.preventDefault()

        try {
            const formdata = new FormData()

            formdata.append("productname", productname)
            formdata.append("productBrand", productBrand)
            formdata.append("productdescription", productdescription)
            formdata.append("productImage", productImage)
            formdata.append("productcost", productcost)
            formdata.append("sellingcost", sellingcost)
            formdata.append("productquantity", productquantity)
            formdata.append("productRating", productRating)

            const data = await axios.post(
                "https://e-com-mobile-app.onrender.com/api/admin/createproduct",
                formdata,
                {
                    withCredentials: true
                }
            )

            console.log(data)
            navigator("/admin/dashboard")

        } catch (error) {
            console.log("Add item data failed:", error.response?.data || error.message)
        }
    }

    const inputStyle = "w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-gray-800 placeholder:text-gray-400"

    const labelStyle = "block text-sm font-semibold text-gray-700 mb-2"

    return (

        <div
            className="min-h-screen relative bg-cover bg-center px-4 py-12"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85')"
            }}
        >

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-slate-950/75"></div>

            {/* Main Container */}
            <div className="relative max-w-4xl mx-auto">

                {/* Heading */}
                <div className="mb-8 text-center">

                    <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-2">
                        Admin Control Panel
                    </p>

                    <h1 className="text-4xl font-bold text-white">
                        Add New Device<span className="text-blue-500">.</span>
                    </h1>

                    <p className="text-gray-300 mt-3">
                        Add a new smartphone to your store inventory.
                    </p>

                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10">

                    <form onSubmit={handleAddDevice}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Product Name */}
                            <div>
                                <label className={labelStyle}>
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter product name"
                                    value={productname}
                                    onChange={(e) => setproductname(e.target.value)}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Product Brand */}
                            <div>
                                <label className={labelStyle}>
                                    Product Brand
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter brand name"
                                    value={productBrand}
                                    onChange={(e) => setproductbrand(e.target.value)}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Product Cost */}
                            <div>
                                <label className={labelStyle}>
                                    Product Cost
                                </label>

                                <input
                                    type="number"
                                    placeholder="Enter buying price"
                                    value={productcost}
                                    onChange={(e) => setproductcost(e.target.value)}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Selling Cost */}
                            <div>
                                <label className={labelStyle}>
                                    Selling Cost
                                </label>

                                <input
                                    type="number"
                                    placeholder="Enter selling price"
                                    value={sellingcost}
                                    onChange={(e) => setsellingcost(e.target.value)}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Quantity */}
                            <div>
                                <label className={labelStyle}>
                                    Product Quantity
                                </label>

                                <input
                                    type="number"
                                    placeholder="Enter quantity"
                                    value={productquantity}
                                    onChange={(e) => setproductquantity(e.target.value)}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Rating */}
                            <div>
                                <label className={labelStyle}>
                                    Product Rating
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    max="5"
                                    step="0.1"
                                    placeholder="Enter rating (0-5)"
                                    value={productRating}
                                    onChange={(e) => setproductrating(e.target.value)}
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="md:col-span-2">

                                <label className={labelStyle}>
                                    Product Description
                                </label>

                                <textarea
                                    rows="4"
                                    placeholder="Write product description..."
                                    value={productdescription}
                                    onChange={(e) => setproductdescription(e.target.value)}
                                    className={`${inputStyle} resize-none`}
                                    required
                                />

                            </div>

                            {/* Image Upload */}
                            <div className="md:col-span-2">

                                <label className={labelStyle}>
                                    Product Image
                                </label>

                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition bg-gray-50">

                                    <div className="text-3xl text-blue-500 mb-3">
                                        ↑
                                    </div>

                                    <p className="text-gray-700 font-medium mb-2">
                                        Upload Product Image
                                    </p>

                                    <p className="text-gray-400 text-xs mb-4">
                                        PNG, JPG or JPEG
                                    </p>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setproductimage(e.target.files[0])}
                                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:cursor-pointer"
                                        required
                                    />

                                    {productImage && (
                                        <p className="text-sm text-green-600 mt-3">
                                            Selected: {productImage.name}
                                        </p>
                                    )}

                                </div>

                            </div>

                        </div>

                        {/* Submit Button */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">

                            <button
                                type="submit"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-lg transition duration-300 shadow-lg shadow-blue-600/20"
                            >
                                Add Device →
                            </button>

                            <button
                                type="button"
                                onClick={() => navigator("/admin/dashboard")}
                                className="px-8 py-3.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

                <p className="text-center text-gray-400 text-xs mt-6">
                    ADMIN PANEL © 2026 · STORE MANAGEMENT
                </p>

            </div>

        </div>
    )
}

export default AddDevice
