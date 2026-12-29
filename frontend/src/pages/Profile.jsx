import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import { useUser } from "../context/UserProvider";
import Navbar from "../component/navbar";

const Profile = () => {
    const { role, authLoading, refreshAuth } = useAuth();
    const { userdata } = useUser();

    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);

const handleLogout = async () => {
    try {
        setLoggingOut(true);

        await axios.get(
            "http://localhost:3000/api/user/logout",
            { withCredentials: true }
        );

        await refreshAuth();
        navigate("/authprofile", { replace: true });

    } catch (error) {
        console.error(
            "Logout Error:",
            error.response?.data || error.message
        );
    } finally {
        setLoggingOut(false);
    }
};

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading Profile...
            </div>
        );
    }

    if (role !== "user") {
        return (
            <Navigate
                to={role === "admin" ? "/admin/dashboard" : "/authprofile"}
                replace
            />
        );
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">

                    <div className="bg-slate-900 p-10 text-center">

                        <div className="w-24 h-24 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">
                            {userdata?.name?.charAt(0).toUpperCase()}
                        </div>

                        <h1 className="text-2xl font-bold text-white mt-4">
                            {userdata?.name}
                        </h1>

                        <p className="text-gray-300 mt-2">
                            User Profile
                        </p>

                    </div>

                    <div className="p-8">

                        <h2 className="text-xl font-bold text-gray-800 mb-6">
                            Personal Information
                        </h2>

                        <div className="space-y-4">

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-500">
                                    Full Name
                                </p>
                                <h3 className="font-semibold text-gray-800 mt-1">
                                    {userdata?.name}
                                </h3>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-500">
                                    Email Address
                                </p>
                                <h3 className="font-semibold text-gray-800 mt-1">
                                    {userdata?.email}
                                </h3>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-500">
                                    User ID
                                </p>
                                <h3 className="font-semibold text-gray-800 mt-1 break-all">
                                    {userdata?._id}
                                </h3>
                            </div>

                        </div>

                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="w-full mt-8 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold py-3 rounded-xl transition duration-300"
                        >
                            {loggingOut ? "Logging Out..." : "Logout"}
                        </button>

                    </div>

                </div>

            </div>
        </>
    );
};

export default Profile;
