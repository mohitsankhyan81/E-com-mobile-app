import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

const Adminlogin = () => {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [loading, setloading] = useState(false);
    const [error, seterror] = useState("");

    const navigate = useNavigate();
    const { refreshAuth } = useAuth();

    const handleAdminlogin = async (e) => {
        e.preventDefault();
        setloading(true);
        seterror("");

        try {
            await axios.post(
                "https://e-com-mobile-app.onrender.com/api/admin/login",
                { email, password },
                { withCredentials: true }
            );

            const verifiedRole = await refreshAuth("admin");

            if (verifiedRole === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                seterror("Admin verification failed. Please login again.");
            }

        } catch (error) {
            console.log("Error in Admin Login", error.response?.data || error.message);

            seterror(
                error.response?.data?.message ||
                "Admin login failed. Please try again."
            );
        } finally {
            setloading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center px-5">

            <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-xl">

                <h1 className="text-2xl font-bold text-gray-900">
                    Admin Login
                </h1>

                <p className="text-sm text-gray-500 mt-2 mb-7">
                    Login to manage your store.
                </p>

                <form onSubmit={handleAdminlogin} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            required
                            className="w-full border rounded-xl px-4 py-3 outline-none focus:border-purple-600"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            required
                            className="w-full border rounded-xl px-4 py-3 outline-none focus:border-purple-600"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-500">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login as Admin"}
                    </button>

                </form>

            </div>
        </div>
    );
};

export default Adminlogin;