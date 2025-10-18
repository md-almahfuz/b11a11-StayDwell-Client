// MyBookings.jsx

import React, { useContext, useState, useEffect } from 'react'; // Added useEffect for potential token refresh handling
//import { Link, useLoaderData } from 'react-router-dom'; // Changed to react-router-dom for Link/useLoaderData
import Navbar from '../components/Navbar';
import { AuthContext } from '../provider/AuthProvider';
import MyBookingsTableRow from '../components/MyBookingsTableRow';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import axiosInstance from '../api/axiosInstance'; // Import your axios instance
import { Link, useLoaderData } from 'react-router';


const MyBookings = () => {
    const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000';

    const loaderData = useLoaderData();
    const initialBookings = loaderData.data || []; // Ensure initialBookings is an array
    const [myBookings, setMyBookings] = useState(initialBookings);
    const { user, loading } = useContext(AuthContext); // Added loading from AuthContext

    // Log the user object to see the accessToken structure
    // console.log('AuthContext User:', user);
    // console.log('Firebase ID Token:', user?.accessToken); // Confirm this holds the Firebase ID token

    const handleDeleteBooking = (bookingId) => {
        // Ensure user and accessToken exist before proceeding
        if (!user || !user.accessToken) {
            toast.error("You are not authenticated. Please log in.");
            return;
        }

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger"
            },
            buttonsStyling: false
        });

        swalWithBootstrapButtons.fire({
            title: "You are about to delete your room booking. Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel!",
            reverseButtons: true
        }).then((result) => {

            if (result.isConfirmed) {
                // Use axiosInstance instead of fetch
                axiosInstance.delete(`/allbookings/${bookingId}`) // axios automatically handles headers.Authorization
                    .then(res => {
                        // Axios response structure is slightly different: data is directly in res.data
                        console.log("Booking deletion response:", res.data);
                        if (res.data.deletedCount) { // Check res.data for deletedCount
                            swalWithBootstrapButtons.fire({
                                title: "Deleted!",
                                text: "Your booking has been deleted.",
                                icon: "success"
                            });
                            setMyBookings(myBookings.filter(booking => booking._id !== bookingId));
                        } else {
                            toast.error("Failed to delete booking.");
                        }
                    })
                    .catch(error => {
                        console.error("Error deleting booking:", error);
                        toast.error(error.response?.data?.message || "An error occurred during deletion.");
                    });
                // IMPORTANT: Include the Authorization header with the Firebase ID token
                // fetch(`${SERVER_URL}/allbookings/${bookingId}`, {
                //     method: 'DELETE',
                //     headers: {
                //         'Content-Type': 'application/json', // Set content type even for DELETE, if your server expects it
                //         'Authorization': `Bearer ${user.accessToken}` // <-- HERE'S THE KEY CHANGE
                //     }
                // })
                //     .then(res => {
                //         if (!res.ok) {
                //             // Handle HTTP errors, e.g., 401 Unauthorized, 403 Forbidden
                //             if (res.status === 401 || res.status === 403) {
                //                 throw new Error("Authentication error. Please log in again.");
                //             }
                //             throw new Error(`HTTP error! status: ${res.status}`);
                //         }
                //         return res.json();
                //     })
                //     .then(data => {
                //         console.log("Booking deletion response:", data);
                //         if (data.deletedCount) {
                //             swalWithBootstrapButtons.fire({
                //                 title: "Deleted!",
                //                 text: "Your booking has been deleted.",
                //                 icon: "success"
                //             });
                //             setMyBookings(myBookings.filter(booking => booking._id !== bookingId));
                //         } else {
                //             toast.error("Failed to delete booking.");
                //         }
                //     })
                //     .catch(error => {
                //         console.error("Error deleting booking:", error);
                //         toast.error(error.message || "An error occurred during deletion.");
                //         // Optionally, redirect to login if it's an auth error
                //         // if (error.message.includes("Authentication error")) {
                //         //   // Programmatically navigate to login if needed
                //         //   // navigate('/auth/login');
                //         // }
                //     });

            } else if (result.dismiss === Swal.DismissReason.cancel) {
                swalWithBootstrapButtons.fire({
                    title: "Cancelled",
                    text: "Your deletion was cancelled.",
                    icon: "error"
                });
            }
        });
    };

    const handleBookingUpdateSuccess = (updatedBookingData) => {
        setMyBookings(prevBookings =>
            prevBookings.map(booking =>
                booking._id === updatedBookingData._id
                    ? { ...booking, ...updatedBookingData }
                    : booking
            )
        );
        toast.success("Booking details updated locally!");
    };

    // If initial loading or user object is not yet available, show a loading state
    if (loading) {
        return <Loading />; // Assuming you have a Loading component
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 ">
            <header className="w-11/11 mx-auto mb-6">
                <Navbar />
            </header>

            <main className="w-11/12 lg:w-10/12 xl:w-9/12 mx-auto my-6 p-6 md:p-8 bg-white rounded-2xl shadow-xl border border-blue-100">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-800 mb-8 text-center leading-tight">
                    My Bookings
                </h1>

                {!user ? (
                    <div className="text-center py-10 px-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <p className="text-xl text-yellow-800 font-semibold mb-4">
                            Please log in to view your bookings.
                        </p>
                        <Link to="/auth/login" className="text-blue-600 hover:underline font-medium">
                            Go to Login / Signup
                        </Link>
                    </div>
                ) : myBookings.length === 0 ? (
                    <div className="text-center py-10 px-4 bg-blue-50 rounded-lg">
                        <p className="text-lg text-gray-600 font-semibold">
                            You currently have no active bookings. Start planning your next trip!
                        </p>
                        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">
                            Browse Hotels
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto custom-scrollbar">
                        <table className="table w-full border-separate" style={{ borderSpacing: '0 10px' }}>
                            <thead className="bg-blue-700 text-white shadow-lg rounded-t-lg">
                                <tr className="h-14">
                                    <th className="rounded-tl-lg text-lg text-left pl-6 font-semibold tracking-wide">Hotel & Room</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Quantity</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Dates</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Price/Night</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Total Price</th>
                                    <th className="rounded-tr-lg text-lg text-center pr-6 font-semibold tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {myBookings.map((booking) => (
                                    <MyBookingsTableRow
                                        key={booking._id}
                                        booking={booking}
                                        onDelete={handleDeleteBooking}
                                        onUpdateSuccess={handleBookingUpdateSuccess}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
};

export default MyBookings;