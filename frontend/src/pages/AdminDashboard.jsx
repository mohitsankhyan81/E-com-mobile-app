import React from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { role, admindata, authLoading } = useAuth();

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Checking Admin Access...
            </div>
        );
    }

    if (role !== "admin") {
        return (
            <Navigate
                to={role === "user" ? "/profile" : "/authprofile"}
                replace
            />
        );
    }

    const handleaddDevice = () => {
        navigate("/admin/dashboard/AddDevice");
    };

    const handlecreateNotifcation = () => {
        navigate("/admin/Cnotify");
    };

    const handleProducts = () => {
        navigate("/product");
    };

    const handlelogout = () => {
        // Logout API abhi tumhare backend code mein confirm nahi hai.
        // Isliye yahan fake logout nahi kiya gaya.
        console.log("Backend logout API required");
    };

    const dashboardItems = [
        {
            title: "Add Device",
            description: "Add new smartphones to your store.",
            icon: "＋",
            action: handleaddDevice,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Notifications",
            description: "Create and manage notifications.",
            icon: "♧",
            action: handlecreateNotifcation,
            color: "bg-purple-100 text-purple-600"
        },
        {
            title: "Edit Products",
            description: "Manage your existing products.",
            icon: "▣",
            action: handleProducts,
            color: "bg-orange-100 text-orange-600"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-8">

            <div className="max-w-5xl mx-auto">

                <div className="flex items-center justify-between mb-8">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Admin Dashboard
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Welcome back, {admindata?.name || "Admin"}!
                        </p>
                    </div>

                    <button
                        onClick={handlelogout}
                        className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 transition"
                    >
                        Logout
                    </button>

                </div>

                <div className="bg-blue-600 rounded-2xl p-6 sm:p-8 text-white mb-8">

                    <p className="text-blue-100 text-sm font-medium">
                        PHONOL ADMIN PANEL
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-3">
                        Manage Your Store
                    </h2>

                    <p className="text-blue-100 text-sm mt-2">
                        Everything you need to manage your smartphone store in one place.
                    </p>

                </div>

                <div className="mb-5">
                    <h2 className="text-lg font-bold text-gray-900">
                        Store Management
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Choose an option to continue.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {dashboardItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={item.action}
                            className="bg-white border border-gray-100 rounded-2xl p-5 text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300"
                        >

                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${item.color}`}>
                                {item.icon}
                            </div>

                            <h3 className="text-base font-bold text-gray-900 mt-5">
                                {item.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                {item.description}
                            </p>

                            <div className="flex justify-end mt-4 text-blue-600 text-sm font-semibold">
                                Manage →
                            </div>

                        </button>
                    ))}

                </div>

                <div className="text-center mt-10 text-xs text-gray-400">
                    © 2026 Phonol. Admin Dashboard.
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;