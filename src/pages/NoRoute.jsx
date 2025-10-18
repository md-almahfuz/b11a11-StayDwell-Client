import React from 'react';

import Navbar from '../components/Navbar';
import { FaExclamationTriangle, FaHome, FaHotel } from 'react-icons/fa'; // Icons for hotel theme
import { Link } from 'react-router';

const NoRoute = () => {
    return (
        <>
            <Navbar /> {/* Your existing Navbar component */}
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col items-center justify-center p-6 font-sans">
                <div className="text-center bg-white shadow-xl rounded-box p-8 md:p-12 max-w-xl w-full border border-blue-100">
                    <FaExclamationTriangle className="text-8xl text-red-600 mx-auto mb-6 animate-pulse-slow" /> {/* Pulse animation for attention */}
                    <h1 className="text-5xl md:text-6xl font-extrabold text-blue-800 mb-4 tracking-tight leading-tight">
                        404: Destination Not Found!
                    </h1>
                    <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                        Uh oh! It seems the room you were trying to book doesn't exist, or you've taken a wrong turn on your journey.
                        The page you're looking for can't be found.
                    </p>

                    {/* Optional: Add an image related to hotels/travel if you have one */}
                    {/* <img src="/assets/broken_map.png" alt="Broken Map" className="mx-auto w-64 h-auto object-cover rounded-box mb-6 shadow-xl border-4 border-blue-200" />
                    <p className="text-sm text-gray-500 italic mt-2">
                        Looks like our navigation got a little lost!
                    </p> */}


                    <div className="flex flex-col md:flex-row justify-center gap-4">
                        <Link
                            to="/"
                            className="btn btn-primary btn-lg bg-blue-700 hover:bg-blue-800 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
                        >
                            <FaHome className="mr-2" /> Back to Home Base
                        </Link>
                        {/* Assuming '/browserooms' is your page for all hotels/rooms */}
                        <Link
                            to="/browserooms"
                            className="btn btn-outline btn-lg text-blue-700 border-blue-700 hover:bg-blue-50 hover:border-blue-800 hover:text-blue-800 transition-all duration-300 transform hover:scale-105"
                        >
                            <FaHotel className="mr-2" /> Browse Our Hotels
                        </Link>
                    </div>

                    <p className="text-sm text-gray-500 mt-10">
                        Error Code: 404. Page not found.
                    </p>
                </div>
            </div>
        </>
    );
};

export default NoRoute;