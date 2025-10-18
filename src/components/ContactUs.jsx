import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { GoogleMap, Marker } from '@react-google-maps/api'; // Only import GoogleMap, Marker
import { toast } from 'react-toastify';
import { useGoogleMaps } from '../contexts/GoogleMapsContext'; // Import your custom hook

// Map container style
const containerStyle = {
    width: '100%',
    height: '350px', // Adjusted height for contact section
    borderRadius: '1rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
};

// Map options
const mapOptions = {
    zoomControl: true,
    mapTypeControl: false,
    scaleControl: false,
    streetViewControl: false,
    rotateControl: false,
    fullscreenControl: false,
};

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, you would send this data to your backend
        console.log('Contact Form Submitted:', formData);
        toast.success('Your message has been sent! We will get back to you soon.');
        // Reset form
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    // Default center for the map (e.g., Melbourne, Australia, which you already had)
    const defaultCenter = {
        lat: -37.8136,
        lng: 144.9631
    };

    // Get isLoaded and loadError from the context, not by calling useJsApiLoader directly
    const { isLoaded, loadError } = useGoogleMaps(); // This is the fix for the loader error

    return (
        <section className="py-12 bg-gradient-to-br from-gray-100 to-white rounded-3xl shadow-xl border border-gray-200 my-12 px-6 md:px-10">
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 leading-tight">
                    Get in Touch
                </h2>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                    Have questions or need assistance? Reach out to us through the form below or via our contact details.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100 flex flex-col justify-between">
                    <div>
                        <h3 className="text-3xl font-bold text-blue-800 mb-6 border-b-2 border-blue-300 pb-3">Our Details</h3>
                        <div className="space-y-6 text-lg text-gray-700">
                            <p className="flex items-center">
                                <FaPhoneAlt className="mr-4 text-blue-600 text-2xl" />
                                <span>Phone: +61 3 1234 5678</span>
                            </p>
                            <p className="flex items-center">
                                <FaEnvelope className="mr-4 text-blue-600 text-2xl" />
                                <span>Email: info@staydwell.com</span>
                            </p>
                            <p className="flex items-center">
                                <FaMapMarkerAlt className="mr-4 text-blue-600 text-2xl" />
                                <span>Address: 67 StayDwell Road, Melbourne, VIC 3000, Australia</span>
                            </p>
                        </div>
                    </div>
                    {/* Google Map */}
                    <div className="w-full mt-8">
                        {/* Conditional rendering based on map loading status from context */}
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
                            // Removed onLoad and onUnmount as state management for 'map' is not used here
                            >
                                <Marker position={defaultCenter} />
                            </GoogleMap>
                        )}
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
                    <h3 className="text-3xl font-bold text-blue-800 mb-6 border-b-2 border-blue-300 pb-3">Send Us a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-2">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-2">Your Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="subject" className="block text-gray-700 text-sm font-semibold mb-2">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-gray-700 text-sm font-semibold mb-2">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                                required
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-md transform hover:scale-105 flex items-center justify-center"
                        >
                            Send Message <FaPaperPlane className="ml-2" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;