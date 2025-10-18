import React from 'react';
import { FaMapMarkerAlt, FaStar, FaHotel } from 'react-icons/fa';
import { Link } from 'react-router';


const HotelCard = ({ hotelData }) => {
    // Destructuring the hotel data
    const {
        _id,
        hotel_id,
        hotel_name,
        description,
        hotel_photos,
        location,
        star_rating,
        total_ratings,
        total_rooms,
        currency
    } = hotelData;

    // Truncate description to approximately 100 words
    const truncatedDescription = description
        ? description.split(' ').slice(0, 100).join(' ') + (description.split(' ').length > 100 ? '...' : '')
        : 'No detailed description available for this hotel.';

    // Helper to render star ratings dynamically
    const renderStarRating = (rating) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            if (i < rating) {
                stars.push(<FaStar key={i} className="text-yellow-500" />);
            } else {
                stars.push(<FaStar key={i} className="text-gray-300" />);
            }
        }
        return stars;
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8 transform transition-transform duration-300 hover:scale-[1.01]">
            {/* Banner Image with Hotel Name and Location */}
            <div className="relative h-96 lg:h-[500px]">
                <img
                    className="w-full h-full object-cover object-center"
                    src={hotel_photos && hotel_photos.length > 0 ? hotel_photos[0] : 'https://i.ibb.co/v4w6b1Gn/shangri-Nankok.png'}
                    alt={`Luxury ${hotel_name}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
                <div className="absolute bottom-6 left-6 text-white p-4">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-lg animate-fade-in-up">
                        {hotel_name}
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-200 flex items-center mt-2 drop-shadow-md animate-fade-in-up delay-100">
                        <FaMapMarkerAlt className="mr-2 text-orange-400" />
                        {location?.city}, {location?.country}
                    </p>
                </div>
            </div>

            {/* Main Content Area - Now a single column */}
            <div className="p-6 md:p-8 lg:p-12">
                <div className="grid grid-cols-1 gap-8"> {/* Changed to single column grid */}
                    {/* Main content column */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 border-b-2 border-indigo-500 pb-2">About {hotel_name}</h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            {truncatedDescription}
                        </p>
                        <p className="text-gray-700 text-base leading-relaxed mb-4">
                            {description.length > 100
                                ? `${description.slice(0, 100)}...`
                                : description}
                        </p>
                        <Link
                            to={`/hoteldetails/${_id}`}
                            className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center mb-6"
                        >
                            Read More
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-4 h-4 ml-1"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                            </svg>
                        </Link>
                        {/* {description && description.split(' ').length > 100 && (
                            <Link
                                to={`/hotels/${hotel_id}`}
                                className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center mb-6"
                            >
                                Read More
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="w-4 h-4 ml-1"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                                </svg>
                            </Link>
                        )} */}

                        {/* Hotel Snapshot - Moved here, now directly under description/read more */}
                        <div className="mt-8 p-6 rounded-2xl shadow-inner bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                            <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b border-blue-300 pb-2 flex items-center">
                                <FaHotel className="mr-2 text-blue-600" /> Hotel Snapshot
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
                                <p>
                                    Nearby Attractions:<span className="font-semibold">{location?.attraction_nearby || 'N/A'}</span>
                                </p>
                                <p>
                                    Total Rooms: <span className="font-semibold">{total_rooms || 'N/A'}</span>
                                </p>
                                <p className="col-span-full flex items-center">
                                    <span className="mr-2">Rating:</span>
                                    <span className="flex items-center text-yellow-500">
                                        {renderStarRating(star_rating)}
                                        <span className="ml-2 text-gray-700 text-sm">
                                            ({star_rating}.0/5.0 based on {total_ratings ? `${total_ratings.toLocaleString()} reviews` : 'no reviews'})
                                        </span>
                                    </span>
                                </p>
                                <p>
                                    **Currency Accepted:** <span className="font-semibold">{currency || 'N/A'}</span>
                                </p>
                                <p>
                                    **Hotel ID:** <span className="font-semibold text-sm text-gray-500">{hotel_id}</span>
                                </p>
                            </div>
                        </div>

                        {/* Show Details Page Button - Moved under Hotel Snapshot */}
                        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                            <p className="text-xl font-bold text-gray-800 mb-6 text-center">See all this hotel has to offer!</p>
                            <Link
                                to={`/hoteldetails/${_id}`}
                                className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-lg transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300"
                            >
                                Show Details Page
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Removed the "Back to All Hotels" link section */}
        </div>
    );
};

export default HotelCard;