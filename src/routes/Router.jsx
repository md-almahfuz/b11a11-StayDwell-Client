// Router.jsx
//import { createBrowserRouter, redirect } from 'react-router-dom'; // Use react-router-dom
import HomeLayouts from '../layouts/HomeLayouts';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../pages/Login';
import Register from '../pages/Register';
import UserProfile from '../pages/UserProfile';
import PrivateRoute from '../provider/PrivateRoute';
import HomePageContent from '../components/HomePageContent';
import Loading from '../pages/Loading';
import HotelDetails from '../pages/HotelDetails';
import AllHotels from '../pages/AllHotels';
import Bookings from '../pages/Bookings';
import MyBookings from '../pages/MyBookings';
import EditModal from '../components/EditModal';
import AboutUs from '../components/AboutUs';

import axiosInstance from '../api/axiosInstance'; // Import your Axios instance
import { getAuth } from 'firebase/auth'; // Import getAuth from firebase/auth
import { createBrowserRouter, redirect } from 'react-router';
import NoRoute from '../pages/NoRoute';

const SERVER_ADDRESS = import.meta.env.VITE_SERVER_URL

const Router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayouts />,
        children: [
            {
                path: "",
                element: <HomePageContent />,
                loader: () => axiosInstance.get('/tophotels'), // Use axiosInstance
                //loader: () => fetch(`${SERVER_ADDRESS}/tophotels`),
                hydrateFallbackElement: <Loading />,
            },
        ],
    },

    {
        path: "/auth",
        element: <AuthLayout />,
        children: [
            {
                path: "/auth/login",
                element: <Login />,
            },
            {
                path: "/auth/register",
                element: <Register />,
            },
            {
                path: "/auth/user-profile",
                element: (
                    <PrivateRoute>
                        <UserProfile />
                    </PrivateRoute>
                ),
            },
        ],
    },

    {
        path: "/hoteldetails/:id",
        element: <HotelDetails />,
        // loader: async ({ params }) => {
        //     const hotelId = params.id;
        //     if (!hotelId) {
        //         throw new Error("No hotel ID found.");
        //     }
        //     // Use axiosInstance. Axios interceptor will handle the token if user is logged in.
        //     return axiosInstance.get(`/hoteldetails/${hotelId}`);
        // },
        // hydrateFallbackElement: <Loading />,
    },

    {
        path: "/browserooms",
        element: <AllHotels />,
        loader: () => axiosInstance.get('/browserooms'),
        hydrateFallbackElement: <Loading />,
    },

    {
        path: "/bookings/:id",
        element: (
            <PrivateRoute>
                <Bookings />
            </PrivateRoute>
        ),
        loader: async ({ params }) => {
            const hotelId = params.id;
            if (!hotelId) {
                throw new Error("No hotel ID found.");
            }
            // Use axiosInstance
            return axiosInstance.get(`/bookings/${hotelId}`);
        },
        hydrateFallbackElement: <Loading />,
    },

    {
        path: "/mybookings/:id",
        element: (
            <PrivateRoute>
                <MyBookings />
            </PrivateRoute>
        ),
        loader: async ({ params }) => {
            const userId = params.id;
            const auth = getAuth(); // Get the Firebase Auth instance
            const user = auth.currentUser; // Get the current authenticated user

            if (!user) {
                // If no user is logged in, redirect to login
                console.log("No user found for /mybookings/:id loader, redirecting to login.");
                return redirect("/auth/login"); // Use redirect from react-router-dom
            }

            // The userId from params should ideally match user.uid from Firebase.
            // You might want to enforce this on the server-side as well.
            if (user.uid !== userId) {
                console.warn("Mismatch between route userId and Firebase user UID.");
                // Optionally redirect or show an error
                return redirect("/auth/login");
            }

            // Axios interceptor will automatically add the Firebase ID token
            try {
                // Axios response from loader will be `res.data` already
                return axiosInstance.get(`/mybookings/${userId}`);
            } catch (error) {
                console.error("Error loading my bookings:", error);
                // Handle token expiration or invalidity in the loader
                if (error.response && error.response.status === 401) {
                    console.log("401 from /mybookings/:id loader, redirecting to login.");
                    return redirect("/auth/login");
                }
                throw error; // Re-throw other errors
            }
        },
        hydrateFallbackElement: <Loading />,
    },
    {
        path: "/updatebooking/:id",
        element: (
            <PrivateRoute>
                <EditModal />
            </PrivateRoute>
        ),
    },
    {
        path: "/aboutus",
        element: <AboutUs />,
    },
    {
        path: "/*",
        element: <NoRoute></NoRoute>,
    },
]);

export default Router;