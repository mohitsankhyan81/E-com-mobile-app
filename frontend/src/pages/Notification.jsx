import React from 'react'
import { useUser } from '../context/UserProvider'
import Navbar from '../component/navbar'

const Notification = () => {

    const { notificationdata } = useUser()

    // Latest notification first
    const sortedNotifications = [...(notificationdata || [])].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )

    return (
      <>
        <Navbar/>
        <div className="min-h-screen bg-gray-100 px-5 py-12">

            <div className="max-w-4xl mx-auto">

                <div className="mb-8">
                    <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
                        Stay Updated
                    </p>

                    <h1 className="text-3xl font-bold text-gray-900 mt-2">
                        Notifications
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Latest offers and updates from our store.
                    </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex items-center justify-between">
                    <h2 className="font-semibold text-gray-800">
                        All Notifications
                    </h2>

                    <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
                        {sortedNotifications.length} Updates
                    </span>
                </div>

                <div className="space-y-4">

                    {sortedNotifications.length > 0 ? (

                        sortedNotifications.map((item, index) => (

                            <div
                                key={item._id}
                                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-200 transition duration-300"
                            >

                                <div className="flex items-start gap-4">

                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
                                        !
                                    </div>

                                    <div className="flex-1 min-w-0">

                                        <div className="flex items-center gap-3 flex-wrap">

                                            <h2 className="text-lg font-semibold text-gray-900">
                                                {item.notificationTitle}
                                            </h2>

                                            {index < 3 && (
                                                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
                                                    NEW
                                                </span>
                                            )}

                                        </div>

                                        <p className="text-gray-500 text-sm leading-6 mt-2">
                                            {item.notification_Descreption}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-4">
                                            {new Date(item.createdAt).toLocaleString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-800">
                                No Notifications
                            </h2>

                            <p className="text-sm text-gray-500 mt-2">
                                You don't have any updates right now.
                            </p>
                        </div>

                    )}

                </div>

            </div>

        </div>
        </>
    )
}

export default Notification
