import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HotelDetailsCard from '../components/HotelDetailsCard';
import axiosInstance from '../api/axiosInstance';
import Loading from './Loading';
import { useParams } from 'react-router';
import { GoogleMapsProvider } from '../contexts/GoogleMapsContext';

const HotelDetails = () => {
    const { id } = useParams(); // Get the hotel ID from the URL parameters
    const [hotelData, setHotelData] = useState(null); // State to store hotel data
    const [loading, setLoading] = useState(true); // State to manage loading status
    const [error, setError] = useState(null); // State to manage error messages

    useEffect(() => {
        const fetchHotelDetails = async () => {
            setLoading(true); // Set loading to true before starting fetch
            setError(null); // Clear any previous errors

            try {
                const response = await axiosInstance.get(`/hoteldetails/${id}`);
                setHotelData(response.data); // Axios puts the actual data in .data
            } catch (err) {
                console.error("Failed to fetch hotel details:", err);
                setError("Failed to load hotel details. Please try again."); // Set an error message

            } finally {
                setLoading(false); // Set loading to false after fetch completes (success or error)
            }
        };

        if (id) { // Only fetch if 'id' exists
            fetchHotelDetails();
        }

    }, [id]); // Re-run effect whenever the 'id' parameter changes

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="flex justify-center items-center h-screen">
                    <Loading /> {/* Or any loading spinner/indicator */}
                </div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />
                <div className="flex justify-center items-center h-screen">
                    {/* <ErrorPage message={error} /> Display generic error message */}
                    <p className="text-red-500 text-xl">{error}</p> {/* Display error message */}
                </div>
            </>
        );
    }

    // If no data and not loading/error, it implies the ID might be invalid or something went wrong silently.
    if (!hotelData) {
        return (
            <>
                <Navbar />
                <div className="flex justify-center items-center h-screen text-xl text-gray-700">
                    <p>No hotel data found for this ID.</p>
                </div>
            </>
        );
    }


    return (
        <div>
            <header className="w-11/12 mx-auto mb-6">
                <Navbar />
            </header>
            <main className="w-11/12 mx-auto my-3 gap-5 grid grid-cols-1 md:grid-cols-12">
                <section className="col-span-12 md:col-span-9">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Hotel Details</h2>
                    <GoogleMapsProvider>
                        <HotelDetailsCard hotelData={hotelData}></HotelDetailsCard>

                    </GoogleMapsProvider>

                </section>

            </main>
        </div>
    );
};

export default HotelDetails;