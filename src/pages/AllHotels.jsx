import React from 'react';
import HotelTableRow from '../components/HotelTableRow'; // Import the new component
import { useLoaderData } from 'react-router';
import Navbar from '../components/Navbar';
import Loading from './Loading';
// Assuming Navbar and Loading components exist and are imported correctly
// import Navbar from '../components/Navbar';
// import Loading from '../components/Loading';

const AllHotels = () => {
    // useParams is for route parameters, useLoaderData is for data loaded by router
    // const { status } = useParams(); // 'status' might not be relevant if you're loading all hotels
    const loadedData = useLoaderData(); // Assuming loader directly returns all hotels data

    // It's good practice to add checks for loaded data
    if (!loadedData) {
        // If no data is loaded, show a loading state or error
        return <Loading />;

    }

    const allhotels = loadedData.data || [];
    // console.log("All Hotels Data:", allhotels); // For debugging

    return (
        <div className=" min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 ">


            <header className="w-11/12 mx-auto mb-6">
                <Navbar />
            </header>

            <main className="w-11/12 lg:w-10/12 xl:w-9/12 mx-auto my-6 p-6 md:p-8 bg-white rounded-2xl shadow-xl border border-blue-100">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-800 mb-8 text-center leading-tight">
                    Explore Our Exquisite Hotels
                </h1>
                {allhotels.length === 0 ? (
                    <p className="text-center text-lg text-gray-600 py-10 px-4 bg-blue-50 rounded-lg">
                        No hotel data available yet. Please check back soon or add new hotels!
                    </p>
                ) : (
                    <div className="overflow-x-auto custom-scrollbar"> {/* Added custom-scrollbar for better aesthetics */}
                        <table className="table w-full border-separate" style={{ borderSpacing: '0 10px' }}>
                            {/* Table Head */}
                            <thead className="bg-blue-700 text-white shadow-lg rounded-t-lg">
                                <tr className="h-14">
                                    <th className="rounded-tl-lg text-lg text-left pl-6 font-semibold tracking-wide">Hotel Name</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Description</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Rooms</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Rating</th>
                                    <th className="text-lg text-left font-semibold tracking-wide">Price/Night</th>
                                    <th className="rounded-tr-lg text-lg text-center pr-6 font-semibold tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            {/* Table Body */}
                            <tbody>
                                {/* Loop through allhotels and render each row using HotelTableRow component */}
                                {allhotels.map((hotelData) => (
                                    <HotelTableRow key={hotelData._id} hotel={hotelData}></HotelTableRow>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AllHotels;