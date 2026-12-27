import axios from "axios";
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

export const userContext = createContext();

const UserProvider = ({ children }) => {
    const [productdata, setproductdata] = useState(null);
    const [notificationdata, setnotificationdata] = useState(null);
    const [userdata, setuserdata] = useState(null);
    const [loading, setloading] = useState(true);

    // User profile fetch
    const refreshUser = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:3000/api/user/getmyprofile",
                { withCredentials: true }
            );

            console.log("Complete API Response:", data);
            setuserdata(data.user);

            return data.user;
        } catch (error) {
            setuserdata(null);
            console.log(
                "User Fetch Error:",
                error.response?.data || error.message
            );

            return null;
        }
    };

    useEffect(() => {
        // Existing product API - preserved
        const fetchproductdata = async () => {
            try {
                const { data } = await axios.get(
                    "http://localhost:3000/api/user/fetchproductdata",
                    { withCredentials: true }
                );

                console.log(data);
                setproductdata(data);
            } catch (error) {
                setproductdata(null);
                console.log("Error in fetching product data");
            }
        };

        // Existing notification API - preserved
        const fetchnotificationdata = async () => {
            try {
                const { data } = await axios.get(
                    "http://localhost:3000/api/notify/getallnotification",
                    { withCredentials: true }
                );

                console.log(data.data);
                setnotificationdata(data.data);
            } catch (error) {
                setnotificationdata(null);
                console.log("Error in fetching notification data");
            }
        };

        const initialize = async () => {
            setloading(true);

            await Promise.all([
                fetchproductdata(),
                fetchnotificationdata(),
                refreshUser()
            ]);

            setloading(false);
        };

        initialize();
    }, []);

    return (
        <userContext.Provider
            value={{
                userdata,
                productdata,
                notificationdata,
                loading,
                refreshUser
            }}
        >
            {children}
        </userContext.Provider>
    );
};

export default UserProvider;

export const useUser = () => useContext(userContext);