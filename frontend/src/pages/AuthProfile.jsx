import React from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import Navbar from "../component/navbar";

const AuthProfile = () => {
    const navigate = useNavigate();
    const { role, authLoading } = useAuth();

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Checking account...
            </div>
        );
    }

    if (role === "admin") {
        return <Navigate to="/admin/profile" replace />;
    }

    if (role === "user") {
        return <Navigate to="/profile" replace />;
    }

    return (
        <>
        <Navbar/>
        <div className="min-h-screen bg-gray-950 flex items-center justify-center px-5">

            <div className="w-full max-w-3xl">

                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white">
                        Welcome Back
                    </h1>

                    <p className="text-gray-400 mt-3">
                        Choose your account type.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                    <div className="bg-white/10 border border-white/10 rounded-2xl p-8 text-center">

                        <h2 className="text-2xl text-white font-bold">
                            User Account
                        </h2>

                        <p className="text-gray-400 text-sm mt-3">
                            Explore products and manage your shopping.
                        </p>

                        <button
                            onClick={() => navigate("/login")}
                            className="w-full mt-7 bg-blue-600 text-white py-3 rounded-xl"
                        >
                            Login as User
                        </button>

                    </div>

                    <div className="bg-white/10 border border-white/10 rounded-2xl p-8 text-center">

                        <h2 className="text-2xl text-white font-bold">
                            Admin Account
                        </h2>

                        <p className="text-gray-400 text-sm mt-3">
                            Manage your mobile store.
                        </p>

                        <button
                            onClick={() => navigate("/admin/login")}
                            className="w-full mt-7 bg-purple-600 text-white py-3 rounded-xl"
                        >
                            Login as Admin
                        </button>

                    </div>

                </div>
            </div>
        </div>
        </>
    );
};

export default AuthProfile;