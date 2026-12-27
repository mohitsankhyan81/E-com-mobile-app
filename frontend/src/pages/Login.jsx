
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "../context/UserProvider";
import heroImage from "../assets/as.jpg";
import Footer from "../component/Footer";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { refreshUser } = useUser();

    const handlelogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            // Step 1: User Login
            const response = await axios.post(
                "https://e-com-mobile-app.onrender.com/api/user/login",
                {
                    email,
                    password
                },
                {
                    withCredentials: true
                }
            );

            console.log("Login Response:", response.data);

            // Step 2: Verify User Profile
            const verifiedUser = await refreshUser();

            console.log("Verified User:", verifiedUser);

            // Step 3: Redirect
            if (verifiedUser) {
                navigate("/profile", { replace: true });
            } else {
                setError(
                    "Login successful, but profile verification failed. Please check your session."
                );
            }

        } catch (error) {
            console.error(
                "Login Error:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Invalid email or password. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="relative min-h-screen w-full flex items-center justify-center px-4 py-8 overflow-hidden">

                <img
                    src={heroImage}
                    alt="Premium Smartphone"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl">

                    <Link to="/" className="text-2xl font-bold text-gray-900">
                        Phonol<span className="text-blue-600">.</span>
                    </Link>

                    <div className="mt-8 mb-7">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome Back
                        </h1>

                        <p className="text-sm text-gray-500 mt-2">
                            Login to continue shopping.
                        </p>
                    </div>

                    <form onSubmit={handlelogin} className="space-y-5">

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 text-sm"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-500">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm transition disabled:opacity-60"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <p className="text-sm text-center text-gray-500 mt-6">
                        Don't have an account?

                        <Link
                            to="/register"
                            className="text-blue-600 font-semibold ml-1"
                        >
                            Sign Up
                        </Link>
                    </p>

                </div>
            </div>

            <Footer />
        </>
    );
};

export default Login;
