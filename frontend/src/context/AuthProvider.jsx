import axios from "axios";
import React, {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

export const authContext = createContext();

const AuthProvider = ({ children }) => {
    // Existing states - preserved
    const [admindata, setadmindata] = useState(null);
    const [productdata, setproductdata] = useState(null);
    const [notificationdata, setnotification] = useState(null);

    // Authentication states
    const [userdata, setuserdata] = useState(null);
    const [role, setrole] = useState(null);
    const [loading, setloading] = useState(true);
    const [authLoading, setauthLoading] = useState(true);

    // Existing admin profile API + role detection
    const fetchdata = async () => {
        try {
            const { data } = await axios.get(
                "https://e-com-mobile-app.onrender.com/api/admin/getadminprofile",
                { withCredentials: true }
            );

            setadmindata(data);
            setuserdata(null);
            setrole("admin");

            return "admin";
        } catch (error) {
            setadmindata(null);
            console.log(
                "Admin Profile:",
                error.response?.data?.message || error.message
            );

            return null;
        }
    };

    // User profile API
    const fetchuserdata = async () => {
        try {
            const { data } = await axios.get(
                "https://e-com-mobile-app.onrender.com/api/user/getmyprofile",
                { withCredentials: true }
            );

            setuserdata(data.user);
            setadmindata(null);
            setrole("user");

            return "user";
        } catch (error) {
            setuserdata(null);
            console.log(
                "User Profile:",
                error.response?.data?.message || error.message
            );

            return null;
        }
    };

    // Login ke baad ya page refresh par authentication check
    const refreshAuth = async (preferredRole = null) => {
        setauthLoading(true);

        try {
            if (preferredRole === "admin") {
                const result = await fetchdata();

                if (!result) {
                    setrole(null);
                }

                return result;
            }

            if (preferredRole === "user") {
                const result = await fetchuserdata();

                if (!result) {
                    setrole(null);
                }

                return result;
            }

            // Initial check: Admin first, then User
            const adminResult = await fetchdata();

            if (adminResult) {
                return adminResult;
            }

            const userResult = await fetchuserdata();

            if (userResult) {
                return userResult;
            }

            setrole(null);
            setadmindata(null);
            setuserdata(null);

            return null;
        } finally {
            setauthLoading(false);
        }
    };

    useEffect(() => {
        // Existing admin products API - preserved
        const fetchproducts = async () => {
            try {
                const { data } = await axios.get(
                    "https://e-com-mobile-app.onrender.com/api/admin/fetchproductdata",
                    { withCredentials: true }
                );

                console.log(data);
                setproductdata(data);
            } catch (error) {
                setproductdata(null);
                console.log("Error in fetching products data");
            }
        };

        // Existing notifications API - preserved
        const fetchnotifications = async () => {
            try {
                const { data } = await axios.get(
                    "https://e-com-mobile-app.onrender.com/api/notify/getallnotification",
                    { withCredentials: true }
                );

                console.log(data);
                console.log("Notification data fetch Successfully");

                setnotification(data);
            } catch (error) {
                console.log("Error in the Notifications data");
            }
        };

        const initialize = async () => {
            setloading(true);

            await Promise.all([
                fetchproducts(),
                fetchnotifications(),
                refreshAuth()
            ]);

            setloading(false);
        };

        initialize();
    }, []);

    return (
        <authContext.Provider
            value={{
                // Existing values - preserved
                admindata,
                productdata,
                notificationdata,
                loading,

                // Authentication values
                userdata,
                role,
                authLoading,
                refreshAuth
            }}
        >
            {children}
        </authContext.Provider>
    );
};

export default AuthProvider;

export const useAuth = () => useContext(authContext);