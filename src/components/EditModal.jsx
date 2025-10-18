// src/components/EditModal.jsx

import React, { useContext, useEffect, useRef, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { FaBed, FaCalendarAlt, FaTimes } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';


const EditModal = ({ isOpen, onClose, bookingData, onUpdateSuccess }) => {
    const SERVER_ADDRESS = import.meta.env.VITE_SERVER_URL;

    const { user } = useContext(AuthContext);
    const firebaseUserId = user?.uid || null;

    const modalRef = useRef(null);

    const [selectedRoomType, setSelectedRoomType] = useState('');
    const [quantity, setQuantity] = useState(1); // Set a default value to avoid undefined
    const [checkInDate, setCheckInDate] = useState(''); // Set a default value
    const [checkOutDate, setCheckOutDate] = useState(''); // Set a default value

    useEffect(() => {
        if (modalRef.current) {
            if (isOpen) {
                modalRef.current.showModal();
                // Ensure bookingData is available before setting state
                if (bookingData) {
                    setSelectedRoomType(bookingData.roomType);
                    setQuantity(bookingData.quantity);
                    setCheckInDate(bookingData.checkInDate);
                    setCheckOutDate(bookingData.checkOutDate);
                }
            } else {
                modalRef.current.close();
            }
        }
    }, [isOpen, bookingData]); // Depend on bookingData to re-initialize if it changes

    const handleModalClick = (e) => {
        if (e.target.tagName === 'DIALOG') {
            onClose();
        }
    };

    const handleEditBooking = (event) => {
        event.preventDefault();

        const form = event.target;
        const formData = new FormData(form);

        const updatedBooking = Object.fromEntries(formData.entries());
        const _id = bookingData._id;

        // Ensure these critical fields are included, even if readOnly on the form
        updatedBooking._id = _id;
        updatedBooking.pricePerNight = bookingData.pricePerNight;
        updatedBooking.hotelId = bookingData.hotelId;
        updatedBooking.userId = firebaseUserId; // Ensure userId is present

        // Since roomType and quantity are readOnly, their values from state are correct
        updatedBooking.roomType = selectedRoomType;
        updatedBooking.quantity = quantity;

        //console.log('Updated Booking Data for Submission:', updatedBooking);

        fetch(`${SERVER_ADDRESS}/updatebooking/${_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedBooking),
        })
            .then(res => {
                if (!res.ok) {
                    // Attempt to read error message from response
                    return res.json().then(err => {
                        throw new Error(err.message || `HTTP error! Status: ${res.status}`);
                    });
                }
                return res.json();
            })
            .then(data => {
                if (data.modifiedCount > 0) {
                    Swal.fire({
                        title: "Booking Updated Successfully!",
                        icon: "success",
                        draggable: true
                    });
                    onClose(); // Close the modal
                    if (onUpdateSuccess) {
                        onUpdateSuccess(updatedBooking); // Call the callback provided by the parent
                    }
                } else {
                    Swal.fire({
                        title: "No Changes Detected",
                        text: "Your booking was not updated as no changes were made or an issue occurred.",
                        icon: "info"
                    });
                }
            })
            .catch(error => {
                console.error('Error updating booking:', error);
                toast.error(`Failed to update booking: ${error.message}`);
            });
    };

    return (
        <dialog id="edit_booking_modal" className="modal modal-bottom sm:modal-middle" ref={modalRef} onClick={handleModalClick}>
            <div className="modal-box w-11/12 max-w-2xl h-[90vh] overflow-y-auto p-0">
                <button
                    onClick={onClose}
                    className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 z-50 text-xl"
                    aria-label="Close booking modal"
                >
                    <FaTimes />
                </button>

                <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-6 md:py-10">
                    <div className="container mx-auto px-4 md:px-6 lg:px-8">
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-blue-100">
                            {/* Assuming bookingData.hotelName is available for display purposes in the title */}
                            <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">Edit Booking for {bookingData?.hotelName || 'Hotel'}</h2>

                            <div className="bg-blue-50 p-6 rounded-xl shadow-inner border border-blue-200 ">
                                <h3 className="text-2xl font-bold text-blue-800 mb-5 flex items-center">
                                    <FaBed className="mr-3 text-blue-600" /> Modify Booking Details
                                </h3>
                                <form onSubmit={handleEditBooking}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                        <div>
                                            <label htmlFor="roomTypeDisplay" className="block text-gray-700 font-semibold mb-2 text-sm">Selected Room Type</label>
                                            <input
                                                type="text"
                                                id="roomTypeDisplay"
                                                name="roomType" // Add name attribute for FormData
                                                className="w-full bg-white border-gray-300 rounded-lg shadow-sm px-4 py-2 text-base"
                                                value={selectedRoomType}
                                                readOnly // Non-editable but included in form data
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="quantity" className="block text-gray-700 font-semibold mb-2 text-sm">Quantity</label>
                                            <input
                                                type="number"
                                                id="quantity"
                                                name="quantity" // Add name attribute for FormData
                                                min="1"
                                                className="w-full bg-white border-gray-300 rounded-lg shadow-sm px-4 py-2 text-base"
                                                value={quantity}
                                                readOnly // Non-editable but included in form data
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="oldCheckInDate" className="block text-gray-700 font-semibold mb-2 text-sm">Current Check-in Date</label>
                                            <input
                                                type="text"
                                                id="oldCheckInDate"
                                                className="w-full bg-gray-100 border-gray-300 rounded-lg shadow-sm px-4 py-2 text-base cursor-not-allowed"
                                                value={bookingData?.checkInDate || ''} // Use optional chaining
                                                disabled // Fully disabled, not submitted
                                            />
                                            <label htmlFor="newCheckInDate" className="block text-gray-700 font-semibold mt-4 mb-2 text-sm">New Check-in Date</label>
                                            <input
                                                type="date"
                                                id="newCheckInDate"
                                                name='checkInDate' // Add name attribute for FormData
                                                className="w-full bg-white border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg shadow-sm px-4 py-2 text-base"
                                                value={checkInDate}
                                                onChange={(e) => setCheckInDate(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="oldCheckOutDate" className="block text-gray-700 font-semibold mb-2 text-sm">Current Check-out Date</label>
                                            <input
                                                type="text"
                                                id="oldCheckOutDate"
                                                className="w-full bg-gray-100 border-gray-300 rounded-lg shadow-sm px-4 py-2 text-base cursor-not-allowed"
                                                value={bookingData?.checkOutDate || ''} // Use optional chaining
                                                disabled // Fully disabled, not submitted
                                            />
                                            <label htmlFor="newCheckOutDate" className="block text-gray-700 font-semibold mt-4 mb-2 text-sm">New Check-out Date</label>
                                            <input
                                                type="date"
                                                id="newCheckOutDate"
                                                name='checkOutDate' // Add name attribute for FormData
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
                                        Confirm Change
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>
    );
};

export default EditModal;