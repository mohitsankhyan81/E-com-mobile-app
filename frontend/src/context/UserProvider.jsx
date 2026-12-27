import axios from "axios";
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

export const userContext = createContext();

const API = "https://e-com-mobile-app.onrender.com";

const UserProvider = ({ children }) => {
    const [productdata, setproductdata] = useState(null);
    const [notificationdata, setnotificationdata] = useState(null);
    const [userdata, setuserdata] = useState(null);

    const [loading, setloading] = useState(true);
    const [userLoading, setuserLoading] = useState(true);

    // USER PROFILE VERIFICATION
    const refreshUser = async () => {
        setuserLoading(true);

        try {
            const { data } = await axios.get(
                `${API}/api/user/getmyprofile`,
                {
                    withCredentials: true
                }
            );

            console.log("User Profile API Response:", data);

            if (!data?.user) {
                console.error("User data not found:", data);
                setuserdata(null);
                return null;
            }

            setuserdata(data.user);

            return data.user;

        } catch (error) {
            console.error(
                "User Profile Verification Error:",
                error.response?.status,
                error.response?.data || error.message
            );

            setuserdata(null);
            return null;

        } finally {
            setuserLoading(false);
        }
    };

    // LOGOUT
    const logoutUser = async () => {
        try {
            await axios.get(
                `${API}/api/user/logout`,
                {
                    withCredentials: true
                }
            );

            setuserdata(null);

            return true;

        } catch (error) {
            console.error(
                "User Logout Error:",
                error.response?.data || error.message
            );

            return false;
        }
    };

    useEffect(() => {
        const fetchproductdata = async () => {
            try {
                const { data } = await axios.get(
                    `${API}/api/user/fetchproductdata`,
                    {
                        withCredentials: true
                    }
                );

                setproductdata(data);

            } catch (error) {
                console.error("Product Fetch Error:", error.message);
                setproductdata(null);
            }
        };

        const fetchnotificationdata = async () => {
            try {
                const { data } = await axios.get(
                    `${API}/api/notify/getallnotification`,
                    {
                        withCredentials: true
                    }
                );

                setnotificationdata(data.data);

            } catch (error) {
                console.error("Notification Fetch Error:", error.message);
                setnotificationdata(null);
            }
        };

        const initialize = async () => {
            setloading(true);

            try {
                await Promise.all([
                    fetchproductdata(),
                    fetchnotificationdata(),
                    refreshUser()
                ]);
            } finally {
                setloading(false);
            }
        };

        initialize();
    }, []);

    return (
        <userContext.Provider
            value={{
                userdata,
                setuserdata,

                productdata,
                notificationdata,

                loading,
                userLoading,

                refreshUser,
                logoutUser
            }}
        >
            {children}
        </userContext.Provider>
    );
};

export default UserProvider;

export const useUser = () => useContext(userContext);