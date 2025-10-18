import React, { useState, useCallback } from 'react';
import { FaMapMarkerAlt, FaStar, FaBed, FaDollarSign, FaSwimmer, FaConciergeBell, FaSpa, FaUtensils, FaUsers } from 'react-icons/fa';
import { IoIosInformationCircle } from 'react-icons/io';
import { GoogleMap, Marker } from '@react-google-maps/api';
import BookingModal from './BookingModal';
import { useGoogleMaps } from '../contexts/GoogleMapsContext';

// Map container style (adjust as needed)
const containerStyle = {
    width: '100%',
    height: '400px', // Set a fixed height for the map
    borderRadius: '1rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
};

// Map options (can be customized)
const mapOptions = {
    zoomControl: true,
    mapTypeControl: false,
    scaleControl: false,
    streetViewControl: false,
    rotateControl: false,
    fullscreenControl: false,
};


const HotelDetailsCard = ({ hotelData }) => {
    // Destructuring the hotel data
    const {
        _id,
        hotel_id,
        hotel_name,
        description,
        hotel_photos,
        room_types,
        location,
        star_rating,
        total_ratings,
        total_rooms,
        currency
    } = hotelData;

    // Fallback for when no hotelData is provided
    if (!hotelData || Object.keys(hotelData).length === 0) {
        return (
            <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg shadow-md">
                <p className="text-xl text-gray-600">No hotel details available.</p>
            </div>
        );
    }

    // Default center for the map if lat/lng are not in hotelData
    const defaultCenter = {
        lat: location?.latitude || 8.0094,
        lng: location?.longitude || 98.8354
    };

    // *** IMPORTANT CHANGE HERE ***
    // Get isLoaded and loadError from the context, not by calling useJsApiLoader directly
    const { isLoaded, loadError } = useGoogleMaps(); // This is the fix for the loader error

    const [map, setMap] = useState(null);

    const onLoad = useCallback(function callback(map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map) {
        setMap(null);
    }, []);

    // State to control the visibility of the booking modal
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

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

    // Functions to open and close the booking modal
    const openBookingModal = () => {
        setIsBookingModalOpen(true);
    };

    const closeBookingModal = () => {
        setIsBookingModalOpen(false);
    };

    return (
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden my-8">
            {/* Header Section: Hotel Name, Location, and Rating */}
            <div className="relative p-6 md:p-10 bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-2 leading-tight">
                    {hotel_name}
                </h1>
                <p className="text-lg md:text-xl flex items-center mb-3">
                    <FaMapMarkerAlt className="mr-3 text-orange-300" />
                    {location?.city}, {location?.country}
                </p>
                <div className="flex items-center text-lg mt-2">
                    <span className="flex items-center mr-2">
                        {renderStarRating(star_rating)}
                    </span>
                    <span className="font-semibold text-blue-700">{star_rating}.0 / 5.0</span>
                    <span className="text-white-500">({total_ratings?.toLocaleString() || 0} reviews)</span>
                </div>
            </div>

            {/* Photo Gallery Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 md:p-10 bg-gray-50">
                {hotel_photos && hotel_photos.length > 0 ? (
                    hotel_photos.map((photo, index) => (
                        <div key={index} className="relative overflow-hidden rounded-lg shadow-md group">
                            <img
                                src={photo}
                                alt={`${hotel_name} photo ${index + 1}`}
                                className="w-full h-60 md:h-72 object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-10 text-gray-500">
                        <p>No photos available for this hotel.</p>
                        <img src="https://via.placeholder.com/600x400?text=No+Hotel+Photos" alt="No photos" className="mx-auto mt-4 rounded-lg shadow-md" />
                    </div>
                )}
            </div>

            {/* Main Content Area */}
            <div className="p-6 md:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left Column: Description & Hotel Overview & Room Types */}
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold text-gray-900 mb-5 pb-3 border-b-2 border-purple-500">
                            Discover {hotel_name}
                        </h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-8">
                            {description || 'A comprehensive description of this exquisite hotel is currently unavailable. Please check back later for more details.'}
                        </p>

                        {/* Hotel Overview / Snapshot */}
                        <div className="bg-purple-50 p-6 rounded-xl shadow-lg border border-purple-200 mb-8">
                            <h3 className="text-2xl font-bold text-purple-800 mb-4 pb-2 border-b border-purple-300 flex items-center">
                                <IoIosInformationCircle className="mr-3 text-purple-600 text-3xl" /> Hotel Overview
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-gray-800 text-lg">
                                <p>
                                    <strong className="text-purple-700">Total Rooms:</strong> {total_rooms || 'N/A'}
                                </p>
                                <p>
                                    <strong className="text-purple-700">Currency:</strong> {currency || 'N/A'}
                                </p>
                                <p className="col-span-full">
                                    <strong className="text-purple-700">Nearby Attractions:</strong> {location?.attraction_nearby || 'Not specified'}
                                </p>
                                <p>
                                    <strong className="text-purple-700">Hotel ID:</strong> <span className="text-sm text-gray-600">{hotel_id}</span>
                                </p>
                                {/* <p>
                                    <strong className="text-purple-700">Database ID:</strong> <span className="text-sm text-gray-600">{_id}</span>
                                </p> */}
                            </div>
                        </div>

                        {/* Room Types Section */}
                        <h3 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-teal-500 flex items-center">
                            <FaBed className="mr-3 text-teal-600" /> Accommodation Options
                        </h3>
                        <div className="space-y-8">
                            {room_types && room_types.length > 0 ? (
                                room_types.map((room, index) => (
                                    <div key={index} className="bg-teal-50 p-6 rounded-xl shadow-md border border-teal-200 transition-all duration-300 hover:shadow-lg hover:border-teal-400">
                                        <h4 className="text-2xl font-bold text-teal-800 mb-3">{room.type}</h4>
                                        <p className="text-xl text-gray-800 mb-4 flex items-center">
                                            <FaDollarSign className="mr-2 text-green-600" />
                                            From **{currency} {room.price_per_night_aud}** per night
                                        </p>
                                        <div className="mb-4">
                                            <h5 className="text-lg font-semibold text-gray-700 mb-2">Amenities:</h5>
                                            <div className="flex flex-wrap gap-3">
                                                {room.amenities.map((amenity, i) => (
                                                    <span key={i} className="bg-teal-100 text-teal-700 text-md px-4 py-2 rounded-full font-medium shadow-sm">
                                                        {amenity}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        {room.room_photos && room.room_photos.length > 0 && (
                                            <div>
                                                <h5 className="text-lg font-semibold text-gray-700 mb-2">Room Gallery:</h5>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                                    {room.room_photos.map((roomPhoto, idx) => (
                                                        <div key={idx} className="overflow-hidden rounded-md shadow-sm">
                                                            <img
                                                                src={roomPhoto}
                                                                alt={`${room.type} photo ${idx + 1}`}
                                                                className="w-full h-32 object-cover transition-transform duration-300 hover:scale-105"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-600 text-lg">No specific room type information available for this hotel.</p>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Location Map & Booking Call to Action */}
                    <div className="lg:col-span-1 bg-gray-50 p-6 rounded-2xl shadow-xl flex flex-col items-center border border-gray-200 sticky top-4 h-fit">
                        <FaMapMarkerAlt className="text-red-500 text-6xl mb-4" />
                        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Our Location</h3>

                        {/* Google Map */}
                        <div className="w-full mb-8">
                            {loadError && (
                                <p className="text-red-500 text-center">Error loading maps: {loadError.message}</p>
                            )}
                            {!isLoaded && !loadError && (
                                <div className="flex items-center justify-center h-40 bg-gray-200 rounded-lg">
                                    <p className="text-gray-600">Loading Map...</p>
                                </div>
                            )}
                            {isLoaded && (
                                <GoogleMap
                                    mapContainerStyle={containerStyle}
                                    center={defaultCenter}
                                    zoom={14}
                                    options={mapOptions}
                                    onLoad={onLoad}
                                    onUnmount={onUnmount}
                                >
                                    <Marker position={defaultCenter} />
                                </GoogleMap>
                            )}
                        </div>

                        {/* Booking Call to Action */}
                        <p className="text-xl font-bold text-gray-800 mb-6 text-center">Ready to book your dream stay?</p>

                        <button
                            onClick={openBookingModal}
                            className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-lg transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={closeBookingModal}
                hotelData={hotelData}
            />
        </div>
    );
};

export default HotelDetailsCard;