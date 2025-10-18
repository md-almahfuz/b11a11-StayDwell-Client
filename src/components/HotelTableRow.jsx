import React from 'react';

import { FaMapMarkerAlt, FaStar, FaBed, FaDollarSign } from 'react-icons/fa'; // Import icons
import { Link } from 'react-router';

const HotelTableRow = ({ hotel }) => {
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
        room_types, // Needed to calculate price
        currency
    } = hotel;

    // Truncate description for display in the table
    const truncatedDescription = description.length > 120
        ? description.slice(0, 117) + "..."
        : description;

    // Helper to render star ratings dynamically
    const renderStarRating = (rating) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            if (i < rating) {
                stars.push(<FaStar key={i} className="text-yellow-500 inline-block mr-0.5 text-sm" />);
            } else {
                stars.push(<FaStar key={i} className="text-gray-300 inline-block mr-0.5 text-sm" />);
            }
        }
        return stars;
    };

    // Calculate minimum price from room types
    const startingPrice = room_types && room_types.length > 0
        ? Math.min(...room_types.map(room => room.price_per_night_aud))
        : null;

    return (
        <tr className="bg-white hover:bg-blue-50 transition-colors duration-200 shadow-sm rounded-lg border-b border-gray-100 last:border-b-0">
            {/* Hotel Name & Photo */}
            <td className="p-4 pl-6 rounded-l-lg">
                <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 h-16 w-16">
                        <img
                            src={hotel_photos && hotel_photos.length > 0 ? hotel_photos[0] : 'https://via.placeholder.com/150?text=Hotel+Image'}
                            alt={`${hotel_name} Photo`}
                            className="object-cover w-full h-full rounded-full border-2 border-blue-300 shadow-md"
                        />
                    </div>
                    <div>
                        <div className="font-bold text-blue-800 text-lg line-clamp-1">{hotel_name}</div>
                        <div className="text-sm opacity-70 text-gray-600 flex items-center">
                            <FaMapMarkerAlt className="mr-1 text-red-500 text-xs" />
                            {location?.city}, {location?.country}
                        </div>
                    </div>
                </div>
            </td>

            {/* Description */}
            <td className="p-4 max-w-xs md:max-w-md">
                <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                    {truncatedDescription || 'No description available.'}
                </p>
            </td>

            {/* Rooms */}
            <td className="p-4">
                <div className="flex items-center text-gray-700 font-medium">
                    <FaBed className="mr-2 text-blue-600" /> {total_rooms || 'N/A'}
                </div>
            </td>

            {/* Rating */}
            <td className="p-4">
                <div className="flex flex-col items-start">
                    <div className="flex items-center">
                        {renderStarRating(star_rating)}
                        <span className="ml-1 text-gray-700 text-sm font-semibold">{star_rating}.0</span>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">({total_ratings?.toLocaleString() || 0} reviews)</span>
                </div>
            </td>

            {/* Price */}
            <td className="p-4">
                {startingPrice ? (
                    <div className="text-blue-700 font-bold text-lg flex items-center">
                        <FaDollarSign className="mr-1 text-green-600 text-md" />
                        {currency} {startingPrice}
                        <span className="text-sm text-gray-500 ml-1">/night</span>
                    </div>
                ) : (
                    <span className="text-gray-500 text-md">N/A</span>
                )}
            </td>

            {/* Actions (View Details) */}
            <td className="p-4 pr-6 rounded-r-lg text-center">
                <Link
                    to={`/hoteldetails/${_id}`} // Use hotel_id or _id as per your routing strategy
                    className="inline-flex items-center bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full transition-colors duration-200 shadow-md text-sm whitespace-nowrap"
                >
                    View Details
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4 ml-2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                        />
                    </svg>
                </Link>
            </td>
        </tr>
    );
};

export default HotelTableRow;