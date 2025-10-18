import React, { useContext, useState, useEffect } from 'react';

import { AuthContext } from '../provider/AuthProvider';
import { FaMapMarkerAlt, FaStar, FaBed, FaDollarSign, FaMinusCircle, FaPlusCircle, FaTrashAlt, FaCalendarAlt } from 'react-icons/fa';
import { toast } from 'react-toastify'; // For user feedback
import { Link, useLoaderData } from 'react-router';
import Navbar from '../components/Navbar';

const Bookings = () => {
    // useLoaderData directly gives the single hotel object
    const hotelData = useLoaderData();

    const { user } = useContext(AuthContext);
    const firebaseUserId = user?.uid || null;

    // State to manage rooms added to the side panel (cart)
    const [bookedRooms, setBookedRooms] = useState([]);
    const [selectedRoomType, setSelectedRoomType] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');

    // Render hotel data or a loading message
    if (!hotelData) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <p className="text-xl text-gray-600">Loading hotel details...</p>
            </div>
        );
    }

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

    // Calculate total price of booked rooms
    const calculateTotalPrice = () => {
        return bookedRooms.reduce((total, item) => total + (item.price_per_night_aud * item.quantity), 0);
    };

    // Handle adding a room to the booking list
    const handleAddRoom = () => {
        if (!selectedRoomType || quantity < 1) {
            toast.error('Please select a room type and a valid quantity.');
            return;
        }
        if (!checkInDate || !checkOutDate) {
            toast.error('Please select check-in and check-out dates.');
            return;
        }

        const roomInfo = hotelData.room_types.find(room => room.type === selectedRoomType);

        if (roomInfo) {
            const existingRoomIndex = bookedRooms.findIndex(
                item => item.room_id === roomInfo.type && item.hotel_id === hotelData.hotel_id
            );

            if (existingRoomIndex > -1) {
                // Update quantity if room already exists
                const updatedBookedRooms = [...bookedRooms];
                updatedBookedRooms[existingRoomIndex].quantity += quantity;
                setBookedRooms(updatedBookedRooms);
                toast.info(`Quantity for ${roomInfo.type} updated!`);
            } else {
                // Add new room
                setBookedRooms([
                    ...bookedRooms,
                    {
                        room_id: roomInfo.type, // Using type as a unique identifier for now
                        hotel_id: hotelData.hotel_id,
                        hotel_name: hotelData.hotel_name,
                        price_per_night_aud: roomInfo.price_per_night_aud,
                        quantity,
                        checkInDate,
                        checkOutDate,
                        photo: roomInfo.room_photos?.[0] || hotelData.hotel_photos?.[0] // First room photo or hotel photo
                    }
                ]);
                toast.success(`${roomInfo.type} added to your booking!`);
            }
            // Reset form fields
            setSelectedRoomType('');
            setQuantity(1);
            setCheckInDate('');
            setCheckOutDate('');

        }
    };

    // Handle removing a room from the booking list
    const handleRemoveRoom = (roomIndex) => {
        const updatedBookedRooms = bookedRooms.filter((_, index) => index !== roomIndex);
        setBookedRooms(updatedBookedRooms);
        toast.warn('Room removed from booking.');
    };

    // Handle modifying quantity of a room in the booking list
    const handleModifyQuantity = (roomIndex, change) => {
        const updatedBookedRooms = [...bookedRooms];
        const currentQuantity = updatedBookedRooms[roomIndex].quantity;
        const newQuantity = currentQuantity + change;

        if (newQuantity > 0) {
            updatedBookedRooms[roomIndex].quantity = newQuantity;
            setBookedRooms(updatedBookedRooms);
            toast.info(`Quantity for ${updatedBookedRooms[roomIndex].room_id} changed.`);
        } else {
            handleRemoveRoom(roomIndex); // Remove if quantity goes to 0 or less
        }
    };

    const handleConfirmBooking = () => {
        if (bookedRooms.length === 0) {
            toast.error('Your booking list is empty. Please add rooms first.');
            return;
        }

        // Here you would typically send `bookedRooms` data to your backend
        // via a fetch/axios call. This is a placeholder.
        console.log("Confirming Booking for User:", firebaseUserId, bookedRooms);
        toast.success('Booking Confirmed! (This is a demo confirmation)');
        setBookedRooms([]); // Clear the booked rooms after confirmation
    };

    return (
        <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle w-9/12">
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-10">

                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Main Content: Hotel Details and Booking Form */}
                        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl border border-blue-100">
                            {/* Hotel Header */}
                            <div className="pb-6 mb-8 border-b border-blue-200">
                                <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-2 leading-tight">
                                    Book Your Stay at {hotelData.hotel_name}
                                </h1>
                                <p className="text-lg text-gray-600 flex items-center">
                                    <FaMapMarkerAlt className="mr-2 text-red-500" />
                                    {hotelData.location?.city}, {hotelData.location?.country}
                                </p>
                                {/* <div className="flex items-center text-xl mt-2">
                                    <span className="mr-2">{renderStarRating(hotelData.star_rating)}</span>
                                    <span className="font-semibold text-blue-700">{hotelData.star_rating}.0 / 5.0</span>
                                    <span className="ml-3 text-gray-500">({hotelData.total_ratings?.toLocaleString() || 0} reviews)</span>
                                </div> */}
                                <div className="flex items-center text-xl mt-2">
                                    {/* This span will contain all stars horizontally */}
                                    <span className="flex items-center mr-2">
                                        {renderStarRating(hotelData.star_rating)}
                                    </span>
                                    <span className="font-semibold text-blue-700">{hotelData.star_rating}.0 / 5.0</span>
                                    <span className="ml-3 text-gray-500">({hotelData.total_ratings?.toLocaleString() || 0} reviews)</span>
                                </div>

                            </div>

                            {/* Hotel Description */}
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-2 border-indigo-400 pb-2">About the Hotel</h2>
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    {hotelData.description || 'A comprehensive description is not available for this hotel at the moment.'}
                                </p>
                            </div>

                            {/* Booking Form */}
                            <div className="bg-blue-50 p-6 rounded-xl shadow-inner border border-blue-200 mb-8">
                                <h3 className="text-2xl font-bold text-blue-800 mb-6 flex items-center">
                                    <FaBed className="mr-3 text-blue-600" /> Choose Your Room
                                </h3>
                                <form onSubmit={(e) => { e.preventDefault(); handleAddRoom(); }}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                        {/* Room Type Selection */}
                                        <div>
                                            <label htmlFor="roomType" className="block text-gray-700 font-semibold mb-2">Room Type</label>
                                            <select
                                                id="roomType"
                                                className="select select-bordered w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2"
                                                value={selectedRoomType}
                                                onChange={(e) => setSelectedRoomType(e.target.value)}
                                                required
                                            >
                                                <option value="" disabled>Select a room type</option>
                                                {hotelData.room_types.map((room, index) => (
                                                    <option key={index} value={room.type}>
                                                        {room.type} ({hotelData.currency} {room.price_per_night_aud} / night)
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        {/* Quantity */}
                                        <div>
                                            <label htmlFor="quantity" className="block text-gray-700 font-semibold mb-2">Quantity</label>
                                            <input
                                                type="number"
                                                id="quantity"
                                                min="1"
                                                className="input input-bordered w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2"
                                                value={quantity}
                                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))} // Ensure quantity is at least 1
                                                required
                                            />
                                        </div>
                                        {/* Check-in Date */}
                                        <div>
                                            <label htmlFor="checkInDate" className="block text-gray-700 font-semibold mb-2">Check-in Date</label>
                                            <input
                                                type="date"
                                                id="checkInDate"
                                                className="input input-bordered w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2"
                                                value={checkInDate}
                                                onChange={(e) => setCheckInDate(e.target.value)}
                                                required
                                            />
                                        </div>
                                        {/* Check-out Date */}
                                        <div>
                                            <label htmlFor="checkOutDate" className="block text-gray-700 font-semibold mb-2">Check-out Date</label>
                                            <input
                                                type="date"
                                                id="checkOutDate"
                                                className="input input-bordered w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2"
                                                value={checkOutDate}
                                                onChange={(e) => setCheckOutDate(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-md transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                                    >
                                        Add Room to Booking
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/*  Show booked rooms at the bottom Booked Rooms */}
                        <div className="lg:col-span-1 bg-white p-8 rounded-3xl shadow-xl border border-blue-100 h-fit sticky top-10"> {/* h-fit and sticky for side panel */}
                            <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-red-400 pb-2">Your Current Booking</h2>

                            {bookedRooms.length === 0 ? (
                                <p className="text-gray-500 text-center py-6">No rooms added yet. Select a room to begin!</p>
                            ) : (
                                <div className="space-y-6 mb-6">
                                    {bookedRooms.map((item, index) => (
                                        <div key={index} className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-200">
                                            <img
                                                src={item.photo}
                                                alt={item.room_id}
                                                className="w-20 h-20 object-cover rounded-md mr-4"
                                            />
                                            <div className="flex-grow">
                                                <h3 className="font-bold text-blue-700 text-lg">{item.room_id}</h3>
                                                <p className="text-gray-600 text-sm">{item.hotel_name}</p>
                                                <p className="text-gray-800 font-semibold flex items-center">
                                                    <FaDollarSign className="mr-1 text-green-600 text-sm" />
                                                    {hotelData.currency} {item.price_per_night_aud} x {item.quantity}
                                                </p>
                                                <p className="text-xs text-gray-500 flex items-center">
                                                    <FaCalendarAlt className="mr-1 text-gray-400" />
                                                    {item.checkInDate} to {item.checkOutDate}
                                                </p>
                                            </div>
                                            <div className="flex flex-col items-end space-y-2 ml-4">
                                                <button
                                                    onClick={() => handleRemoveRoom(index)}
                                                    className="btn btn-sm btn-circle btn-error text-white tooltip tooltip-left"
                                                    data-tip="Remove"
                                                >
                                                    <FaTrashAlt />
                                                </button>
                                                <div className="flex items-center space-x-1">
                                                    <button
                                                        onClick={() => handleModifyQuantity(index, -1)}
                                                        className="btn btn-sm btn-circle btn-ghost text-red-500"
                                                    >
                                                        <FaMinusCircle />
                                                    </button>
                                                    <span className="font-bold text-gray-800">{item.quantity}</span>
                                                    <button
                                                        onClick={() => handleModifyQuantity(index, 1)}
                                                        className="btn btn-sm btn-circle btn-ghost text-green-500"
                                                    >
                                                        <FaPlusCircle />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {bookedRooms.length > 0 && (
                                <div className="mt-8 pt-6 border-t border-gray-200">
                                    <div className="flex justify-between items-center text-2xl font-bold text-gray-900 mb-6">
                                        <span>Total:</span>
                                        <span>{hotelData.currency} {calculateTotalPrice().toFixed(2)}</span>
                                    </div>
                                    <button
                                        onClick={handleConfirmBooking}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-lg transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            )}
                            {!firebaseUserId && (
                                <div className="mt-6 text-center bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                                    <p className="text-yellow-800 font-semibold mb-2">Please log in to finalize your booking!</p>
                                    <Link to="/auth/login" className="text-blue-600 hover:underline">Log In Here</Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* // <div>
        //     <header className="w-11/12 mx-auto my-3">
        //         <Navbar />
        //     </header>



        // </div> */}

        </dialog>


    );
};

export default Bookings;