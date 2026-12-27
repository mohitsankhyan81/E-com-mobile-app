import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'
import heroImage from '../assets/as.jpg'
import Footer from '../component/Footer'

const Register = () => {

    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [loading, setloading] = useState(false)
    const [error, seterror] = useState("")

    const navigate = useNavigate()
    const { role, authLoading } = useAuth()

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Checking account...
            </div>
        )
    }

    if (role === "admin") {
        return <Navigate to="/admin/profile" replace />
    }

    if (role === "user") {
        return <Navigate to="/profile" replace />
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setloading(true)
        seterror("")

        try {
            const { data } = await axios.post(
                "https://e-com-mobile-app.onrender.com/api/user/register",
                { name, email, password },
                { withCredentials: true }
            )

            console.log(data)
            console.log("User Registered Successfully")

            navigate("/login")

        } catch (error) {
            console.log("Error in register:", error.response?.data || error.message)
            seterror(error.response?.data?.message || "Registration failed. Please try again.")
        } finally {
            setloading(false)
        }
    }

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

                <div className="mt-7 mb-7">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Create Account
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Sign up to explore our latest smartphones.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setname(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-500">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm transition disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-sm text-center text-gray-500 mt-6">
                    Already have an account?
                    <Link to="/login" className="text-blue-600 font-semibold ml-1 hover:underline">
                        Login
                    </Link>
                </p>

            </div>
        </div>

        <Footer />
        </>
    )
}

export default Register
