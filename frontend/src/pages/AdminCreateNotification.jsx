
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import bgImage from "../assets/as.jpg";
const AdminCreateNotification = () => {

    const [notificationTitle, setnotificationtitlle] = useState("")
    const [notification_Descreption, setnotificationdescription] = useState("")
    const [loading, setloading] = useState(false)

    const navigator = useNavigate()

    const handleNotify = async (e) => {
        e.preventDefault()
        setloading(true)

        try {
            const { data } = await axios.post(
                "https://e-com-mobile-app.onrender.com/api/notify/createNotifaction",
                { notificationTitle, notification_Descreption },
                { withCredentials: true }
            )

            console.log(data)
            console.log("Notification create successfully")
            navigator("/admin/dashboard")

        } catch (error) {
            console.log("Error in creating notification ", error)
        } finally {
            setloading(false)
        }
    }

    return (
            <div
            className="min-h-screen flex items-center justify-center px-4 py-8 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bgImage})` }}
            >
            <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">

                <h1 className="text-2xl font-bold text-gray-900">
                    Create Notification
                </h1>

                <p className="text-sm text-gray-500 mt-2 mb-7">
                    Send a notification to your customers.
                </p>

                <form onSubmit={handleNotify} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notification Title
                        </label>

                        <input
                            type="text"
                            placeholder="Enter notification title"
                            value={notificationTitle}
                            onChange={(e) => setnotificationtitlle(e.target.value)}
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notification Description
                        </label>

                        <textarea
                            placeholder="Enter notification description"
                            value={notification_Descreption}
                            onChange={(e) => setnotificationdescription(e.target.value)}
                            required
                            rows="4"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 resize-none transition"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm transition disabled:opacity-60"
                    >
                        {loading ? "Creating..." : "Create Notification"}
                    </button>

                </form>

            </div>

        </div>
    )
}

export default AdminCreateNotification
