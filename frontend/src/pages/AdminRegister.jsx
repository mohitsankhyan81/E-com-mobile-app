import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminRegister = () => {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [loading, setloading] = useState(false);
    const [error, seterror] = useState("");

    const navigate = useNavigate();

    const handleAdminRegister = async (e) => {
        e.preventDefault();
        setloading(true);
        seterror("");

        try {
            const { data } = await axios.post(
                "https://e-com-mobile-app.onrender.com/api/admin/register",
                { name, email, password },
                { withCredentials: true }
            );

            console.log(data);
            navigate("/admin/login");

        } catch (error) {
            console.log("Error in Admin register", error.response?.data || error.message);
            seterror(error.response?.data?.message || "Admin registration failed");
        } finally {
            setloading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-2xl font-bold mb-6">
                    Register Admin
                </h1>

                <form onSubmit={handleAdminRegister} className="space-y-4">

                    <div>
                        <label className="block mb-2">Name</label>
                        <input
                            type="text"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setname(e.target.value)}
                            required
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Email</label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            required
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            required
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-500">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gray-900 text-white p-3 rounded-lg disabled:opacity-50"
                    >
                        {loading ? "Registering..." : "Register Admin"}
                    </button>

                </form>

            </div>
        </div>
    );
};

export default AdminRegister;