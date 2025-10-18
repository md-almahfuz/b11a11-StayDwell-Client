// src/components/BookingModal.jsx

import React, { useContext, useState, useEffect, useRef } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { FaMapMarkerAlt, FaStar, FaBed, FaDollarSign, FaMinusCircle, FaPlusCircle, FaTrashAlt, FaCalendarAlt, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Link } from 'react-router';


const BookingModal = ({ isOpen, onClose, hotelData }) => {
    const SERVER_ADDRESS = import.meta.env.VITE_SERVER_URL
    const { user } = useContext(AuthContext);
    const firebaseUserId = user?.uid || null;

    const modalRef = useRef(null);

    const [bookedRooms, setBookedRooms] = useState([]);
    const [selectedRoomType, setSelectedRoomType] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');

    useEffect(() => {
        if (modalRef.current) {
            if (isOpen) {
                modalRef.current.showModal();
                setBookedRooms([]);
                setSelectedRoomType('');
                setQuantity(1);
                setCheckInDate('');
                setCheckOutDate('');
            } else {
                modalRef.current.close();
            }
        }
    }, [isOpen, hotelData]);

    if (!hotelData) {
        return null;
    }

    const renderStarRating = (rating) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            if (i < rating) {
                stars.push(<FaStar key={i} className="text-yellow-500 inline-block mr-0.5" />);
            } else {
                stars.push(<FaStar key={i} className="text-gray-300 inline-block mr-0.5" />);
            }
        }
        return stars;
    };

    const calculateTotalPrice = () => {
        return bookedRooms.reduce((total, item) => total + (item.price_per_night_aud * item.quantity), 0);
    };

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
                item => item.room_id === roomInfo.type && item.hotel_id === hotelData.hotel_id &&
                    item.checkInDate === checkInDate && item.checkOutDate === checkOutDate
            );

            if (existingRoomIndex > -1) {
                const updatedBookedRooms = [...bookedRooms];
                updatedBookedRooms[existingRoomIndex].quantity += quantity;
                setBookedRooms(updatedBookedRooms);
                toast.info(`Quantity for ${roomInfo.type} updated!`);
            } else {
                setBookedRooms([
                    ...bookedRooms,
                    {
                        room_id: roomInfo.type,
                        hotel_id: hotelData.hotel_id,
                        hotel_name: hotelData.hotel_name,
                        price_per_night_aud: roomInfo.price_per_night_aud,
                        quantity,
                        checkInDate,
                        checkOutDate,
                        photo: roomInfo.room_photos?.[0] || hotelData.hotel_photos?.[0]
                    }
                ]);
                toast.success(`${roomInfo.type} added to your booking!`);
                fetch(`${SERVER_ADDRESS}/bookings`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            userId: firebaseUserId,
                            hotelId: hotelData.hotel_id,
                            hotelName: hotelData.hotel_name,
                            hotelPhotos: hotelData.hotel_photos?.[0],
                            roomType: roomInfo.type,
                            quantity,
                            checkInDate,
                            checkOutDate,
                            pricePerNight: roomInfo.price_per_night_aud,
                        }),
                    }
                )
                    .then(response => response.json())
                    .then(data => {
                        console.log('Booking added:', data);
                    })
                    .catch(error => {
                        console.error('Error adding booking:', error);
                    }
                    )

            }
            setSelectedRoomType('');
            setQuantity(1);
            setCheckInDate('');
            setCheckOutDate('');
        }
    };

    const handleRemoveRoom = (roomIndex) => {
        const updatedBookedRooms = bookedRooms.filter((_, index) => index !== roomIndex);
        setBookedRooms(updatedBookedRooms);
        toast.warn('Room removed from booking.');
    };

    const handleModifyQuantity = (roomIndex, change) => {
        const updatedBookedRooms = [...bookedRooms];
        const currentQuantity = updatedBookedRooms[roomIndex].quantity;
        const newQuantity = currentQuantity + change;

        if (newQuantity > 0) {
            updatedBookedRooms[roomIndex].quantity = newQuantity;
            setBookedRooms(updatedBookedRooms);
            toast.info(`Quantity for ${updatedBookedRooms[roomIndex].room_id} changed.`);
        } else {
            handleRemoveRoom(roomIndex);
        }
    };

    // Handle booking confirmation

    const handleConfirmBooking = () => {
        if (bookedRooms.length === 0) {
            toast.error('Your booking list is empty. Please add rooms first.');
            return;
        }

        console.log("Confirming Booking for User:", firebaseUserId, bookedRooms);
        toast.success('Booking Confirmed! (This is a demo confirmation)');
        setBookedRooms([]);
        onClose();
    };

    const handleModalClick = (e) => {
        if (e.target.tagName === 'DIALOG') {
            onClose();
        }
    };

    // console.log("Booked Rooms:", bookedRooms);

    return (
        <dialog id="booking_modal" className="modal modal-bottom sm:modal-middle" ref={modalRef} onClick={handleModalClick}>
            <div className="modal-box w-11/12 max-w-9xl h-[90vh] overflow-y-auto p-0">
                <button
                    onClick={onClose}
                    className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 z-50 text-xl"
                    aria-label="Close booking modal"
                >
                    <FaTimes />
                </button>

                <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-6 md:py-10">
                    <div className="container mx-auto px-4 md:px-6 lg:px-8">
                        {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10"> */}
                        <div className="gap-8 md:gap-10">
                            {/* Main Content: Hotel Details and Booking Form */}
                            <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-blue-100">
                                {/* Hotel Header */}
                                <div className="pb-4 mb-6 border-b border-blue-200">
                                    <h1 className="text-3xl md:text-4xl font-extrabold text-blue-800 mb-1 leading-tight">
                                        Book Your Stay at {hotelData.hotel_name}
                                    </h1>
                                    <p className="text-md text-gray-600 flex items-center">
                                        <FaMapMarkerAlt className="mr-2 text-red-500 text-sm" />
                                        {hotelData.location?.city}, {hotelData.location?.country}
                                    </p>
                                    <div className="flex items-center text-lg mt-2">
                                        <span className="flex items-center mr-2">
                                            {renderStarRating(hotelData.star_rating)}
                                        </span>
                                        <span className="font-semibold text-blue-700">{hotelData.star_rating}.0 / 5.0</span>
                                        <span className="ml-2 text-gray-500">({hotelData.total_ratings?.toLocaleString() || 0} reviews)</span>
                                    </div>
                                </div>

                                {/* Hotel Description (simplified for modal view) */}
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b-2 border-indigo-400 pb-1">About</h2>
                                    <p className="text-gray-700 text-base leading-relaxed line-clamp-4">
                                        {hotelData.description || 'A comprehensive description is not available for this hotel at the moment.'}
                                    </p>
                                </div>

                                {/* Booking Form */}
                                <div className="bg-blue-50 p-6 rounded-xl shadow-inner border border-blue-200 ">
                                    <h3 className="text-2xl font-bold text-blue-800 mb-5 flex items-center">
                                        <FaBed className="mr-3 text-blue-600" /> Choose Your Room
                                    </h3>
                                    <form onSubmit={(e) => { e.preventDefault(); handleAddRoom(); }}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                            <div>
                                                <label htmlFor="roomType" className="block text-gray-700 font-semibold mb-2 text-sm">Room Type</label>
                                                <select
                                                    id="roomType"
                                                    className="w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2 text-base"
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
                                            <div>
                                                <label htmlFor="quantity" className="block text-gray-700 font-semibold mb-2 text-sm">Quantity</label>
                                                <input
                                                    type="number"
                                                    id="quantity"
                                                    min="1"
                                                    className="w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2 text-base"
                                                    value={quantity}
                                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="checkInDate" className="block text-gray-700 font-semibold mb-2 text-sm">Check-in Date</label>
                                                <input
                                                    type="date"
                                                    id="checkInDate"
                                                    className="w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2 text-base"
                                                    value={checkInDate}
                                                    onChange={(e) => setCheckInDate(e.target.value)}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="checkOutDate" className="block text-gray-700 font-semibold mb-2 text-sm">Check-out Date</label>
                                                <input
                                                    type="date"
                                                    id="checkOutDate"
                                                    className="w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2 text-base"
                                                    value={checkOutDate}
                                                    onChange={(e) => setCheckOutDate(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-5 rounded-lg transition-all duration-300 text-lg shadow-md transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                                        >
                                            Add Room to Booking
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* Right Column: Side Panel for Booked Rooms */}
                            <div className="lg:col-span-1 bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-blue-100 h-fit">
                                <h2 className="text-2xl font-bold text-gray-800 mb-5 border-b-2 border-red-400 pb-2">Your Current Booking</h2>

                                {bookedRooms.length === 0 ? (
                                    <p className="text-gray-500 text-center py-5 text-sm">No rooms added yet. Select a room to begin!</p>
                                ) : (
                                    <div className="space-y-5 mb-6">
                                        {bookedRooms.map((item, index) => (
                                            <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg shadow-sm border border-gray-200">
                                                <img
                                                    src={item.photo}
                                                    alt={item.room_id}
                                                    className="w-16 h-16 object-cover rounded-md mr-3"
                                                />
                                                <div className="flex-grow">
                                                    <h3 className="font-bold text-blue-700 text-md">{item.room_id}</h3>
                                                    <p className="text-gray-600 text-xs">{item.hotel_name}</p>
                                                    <p className="text-gray-800 font-semibold flex items-center text-sm">
                                                        <FaDollarSign className="mr-1 text-green-600 text-xs" />
                                                        {hotelData.currency} {item.price_per_night_aud} x {item.quantity}
                                                    </p>
                                                    <p className="text-xs text-gray-500 flex items-center mt-1">
                                                        <FaCalendarAlt className="mr-1 text-gray-400" />
                                                        {item.checkInDate} to {item.checkOutDate}
                                                    </p>
                                                </div>
                                                <div className="flex flex-col items-end space-y-1 ml-3">
                                                    <button
                                                        onClick={() => handleRemoveRoom(index)}
                                                        className="btn btn-sm btn-circle btn-error text-white text-xs tooltip tooltip-left"
                                                        data-tip="Remove"
                                                    >
                                                        <FaTrashAlt />
                                                    </button>
                                                    <div className="flex items-center space-x-1">
                                                        <button
                                                            onClick={() => handleModifyQuantity(index, -1)}
                                                            className="btn btn-sm btn-circle btn-ghost text-red-500 text-xs"
                                                        >
                                                            <FaMinusCircle />
                                                        </button>
                                                        <span className="font-bold text-gray-800 text-sm">{item.quantity}</span>
                                                        <button
                                                            onClick={() => handleModifyQuantity(index, 1)}
                                                            className="btn btn-sm btn-circle btn-ghost text-green-500 text-xs"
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
                                    <div className="mt-6 pt-5 border-t border-gray-200">
                                        <div className="flex justify-between items-center text-xl font-bold text-gray-900 mb-5">
                                            <span>Total:</span>
                                            <span>{hotelData.currency} {calculateTotalPrice().toFixed(2)}</span>
                                        </div>
                                        <button
                                            onClick={handleConfirmBooking}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-lg transition-all duration-300 text-lg shadow-lg transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                                        >
                                            Proceed to Checkout
                                        </button>
                                    </div>
                                )}
                                {!firebaseUserId && (
                                    <div className="mt-5 text-center bg-yellow-50 p-3 rounded-lg border border-yellow-200 text-sm">
                                        <p className="text-yellow-800 font-semibold mb-2">Please log in to finalize your booking!</p>
                                        <Link to="/auth/login" className="text-blue-600 hover:underline">Log In Here</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </dialog >
    );
};

export default BookingModal;