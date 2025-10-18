// src/components/MyBookingsTableRow.jsx

import React, { useState } from 'react';
import { FaCalendarAlt, FaDollarSign, FaBed, FaTrashAlt, FaEdit } from 'react-icons/fa';
import BookingModal from './BookingModal';
import EditModal from './EditModal';


const MyBookingsTableRow = ({ booking, onDelete, onUpdateSuccess }) => {
    // Destructuring booking data
    const {
        _id,
        roomType,
        hotelName,
        hotelPhotos,
        quantity,
        checkInDate,
        checkOutDate,
        pricePerNight
    } = booking;


    const totalBookingPrice = (pricePerNight * quantity).toFixed(2);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    // Functions to open and close the booking modal
    const openEditModal = () => {
        setIsEditModalOpen(true);
    };

    const closeEditModal = () => {
        setIsEditModalOpen(false);
    };



    // Function to handle successful update from EditModal
    // This function will be called when the EditModal successfully updates the booking
    // and it will close the modal and pass the updated booking data back to the parent component.
    // This is the new callback function that will be passed to EditModal.

    const handleEditModalUpdateSuccess = (updatedBookingData) => {
        closeEditModal(); // Close the modal
        if (onUpdateSuccess) {
            console.log("Calling onUpdateSuccess from MyBookingsTableRow with data:", updatedBookingData);
            onUpdateSuccess(updatedBookingData); // Now pass the updated data to the parent
        }
    };

    return (
        <tr className="bg-white hover:bg-blue-50 transition-colors duration-200 shadow-sm rounded-lg border-b border-gray-100 last:border-b-0">
            {/* Hotel & Room Info */}
            <td className="p-4 pl-6 rounded-l-lg">
                <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 h-16 w-16">
                        <img
                            src={hotelPhotos || 'https://via.placeholder.com/150?text=Hotel+Image'}
                            alt={`${hotelName || 'Hotel'} Photo`}
                            className="object-cover w-full h-full rounded-md border-2 border-blue-300 shadow-sm"
                        />
                    </div>
                    <div>
                        <div className="font-bold text-blue-800 text-lg line-clamp-1">{hotelName || 'N/A'}</div>
                        <div className="text-sm text-gray-600 flex items-center mt-1">
                            <FaBed className="mr-2 text-blue-600 text-sm" /> {roomType || 'N/A'}
                        </div>
                    </div>
                </div>
            </td>

            {/* Quantity */}
            <td className="p-4">
                <span className="bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full text-sm">
                    {quantity} Room{quantity > 1 ? 's' : ''}
                </span>
            </td>

            {/* Dates */}
            <td className="p-4">
                <div className="text-gray-700 text-sm flex items-center">
                    <FaCalendarAlt className="mr-2 text-purple-600 text-sm" />
                    <div className="flex flex-col">
                        <span>{checkInDate}</span>
                        <span className="text-xs text-gray-500">to</span>
                        <span>{checkOutDate}</span>
                    </div>
                </div>
            </td>

            {/* Price Per Night */}
            <td className="p-4">
                <div className="text-blue-700 font-semibold text-md flex items-center">
                    <FaDollarSign className="mr-1 text-green-600 text-sm" />
                    {/* {currency || 'N/A'} {pricePerNight?.toFixed(2) || 'N/A'} */}
                    {pricePerNight?.toFixed(2) || 'N/A'}
                </div>
            </td>

            {/* Total Price */}
            <td className="p-4">
                <div className="text-blue-900 font-bold text-lg flex items-center">
                    <FaDollarSign className="mr-1 text-green-700 text-md" />
                    {/* {currency || 'N/A'} {totalBookingPrice} */}
                    {totalBookingPrice}

                </div>
            </td>

            {/* Actions (Edit & Delete) */}
            <td className="p-4 pr-6 rounded-r-lg text-center">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    {/* Edit and Delete buttons */}
                    <button
                        onClick={openEditModal}
                        className="btn btn-sm bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded-md transition-colors duration-200 shadow-md text-xs sm:text-sm flex items-center"
                    >
                        <FaEdit className="mr-1" /> Edit
                    </button>
                    <button
                        onClick={() => onDelete(_id)} // Pass the booking _id for deletion
                        className="btn btn-sm bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-md transition-colors duration-200 shadow-md text-xs sm:text-sm flex items-center"
                    >
                        <FaTrashAlt className="mr-1" /> Delete
                    </button>
                    {/* Render the BookingModal component */}
                    <EditModal
                        isOpen={isEditModalOpen}
                        onClose={closeEditModal}
                        bookingData={booking} // Pass the current Bookings's data to the modal
                        onUpdateSuccess={handleEditModalUpdateSuccess} // Pass the new callback

                    />
                </div>
            </td>
        </tr>

    );
};

export default MyBookingsTableRow;