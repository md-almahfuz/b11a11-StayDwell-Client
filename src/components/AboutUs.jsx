import React from 'react';
import { FaGlobeAmericas, FaHeart, FaLightbulb, FaUsers, FaStar, FaBuilding, FaCar, FaHandshake, FaPaperPlane } from 'react-icons/fa';
import { Link } from 'react-router';
import Navbar from './Navbar';
// Assuming react-router-dom for navigation

const AboutUs = () => {
    const heroImageBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==";
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 ">
            <header className="w-11/12 mx-auto my-3 mb-10 ">
                <Navbar />
            </header>
            <section className="relative bg-cover bg-center h-[400px] md:h-[500px] flex items-center justify-center text-white text-center rounded-3xl shadow-xl mx-auto w-11/12 overflow-hidden"
                style={{ backgroundImage: { heroImageBase64 } }}>
                <div className="absolute inset-0 bg-black opacity-60"></div>
                <div className="relative z-10 p-6">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
                        About StayDwell
                    </h1>
                    <p className="text-lg md:text-xl max-w-3xl mx-auto">
                        Your trusted partner in creating unforgettable travel experiences and seamless event planning.
                    </p>
                </div>
            </section>

            {/* Our Story/Mission Section */}
            <section className="container mx-auto px-4 md:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
                        <h2 className="text-4xl font-bold text-blue-800 mb-6 border-b-2 border-blue-300 pb-3">
                            Our Story & Mission
                        </h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-4">
                            StayDwell was founded with a simple yet powerful vision: to simplify travel and event planning, making it accessible, enjoyable, and tailored to individual needs. We believe that every journey and every celebration should be a seamless and memorable experience.
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            Our mission is to provide a comprehensive platform where users can effortlessly book top-rated accommodations, secure reliable car rentals, and find the perfect venue for any occasion, all while enjoying exceptional service and competitive prices.
                        </p>
                    </div>
                    <div className="flex justify-center items-center">
                        <FaGlobeAmericas className="text-blue-600 text-9xl md:text-[12rem] opacity-75" />
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4 md:px-8 text-center">
                    <h2 className="text-4xl font-bold text-purple-800 mb-12 border-b-2 border-purple-300 pb-3 inline-block">
                        Our Core Values
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
                        {/* Value Card 1: Customer Centricity */}
                        <div className="bg-purple-50 p-6 rounded-xl shadow-md border border-purple-200 hover:shadow-lg transition-shadow duration-300">
                            <FaHeart className="text-purple-600 text-5xl mb-4 mx-auto" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Centricity</h3>
                            <p className="text-gray-700 text-base">
                                We prioritize your needs, ensuring every interaction and service is designed to exceed your expectations.
                            </p>
                        </div>
                        {/* Value Card 2: Innovation */}
                        <div className="bg-purple-50 p-6 rounded-xl shadow-md border border-purple-200 hover:shadow-lg transition-shadow duration-300">
                            <FaLightbulb className="text-purple-600 text-5xl mb-4 mx-auto" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
                            <p className="text-gray-700 text-base">
                                Constantly evolving our platform with cutting-edge solutions to enhance your experience.
                            </p>
                        </div>
                        {/* Value Card 3: Reliability */}
                        <div className="bg-purple-50 p-6 rounded-xl shadow-md border border-purple-200 hover:shadow-lg transition-shadow duration-300">
                            <FaStar className="text-purple-600 text-5xl mb-4 mx-auto" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Reliability</h3>
                            <p className="text-gray-700 text-base">
                                Providing trustworthy services and dependable support, every step of the way.
                            </p>
                        </div>
                        {/* Value Card 4: Community */}
                        <div className="bg-purple-50 p-6 rounded-xl shadow-md border border-purple-200 hover:shadow-lg transition-shadow duration-300">
                            <FaUsers className="text-purple-600 text-5xl mb-4 mx-auto" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Community</h3>
                            <p className="text-gray-700 text-base">
                                Building a vibrant network of travelers and partners, fostering connection and shared experiences.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Offer Section */}
            <section className="container mx-auto px-4 md:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-blue-800 mb-4 border-b-2 border-blue-300 pb-3 inline-block">
                        What We Offer
                    </h2>
                    <p className="text-lg text-gray-700 max-w-2xl mx-auto mt-4">
                        StayDwell is your all-in-one platform for comprehensive travel and event solutions.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Offer Card 1: Hotels */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100 text-center hover:shadow-xl transition-shadow duration-300">
                        <FaBuilding className="text-blue-600 text-6xl mb-4 mx-auto" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Hotel Bookings</h3>
                        <p className="text-gray-700 text-base">
                            Access a curated selection of top-rated hotels worldwide, from luxury resorts to cozy boutique stays.
                        </p>
                        <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline font-semibold">
                            Find Hotels
                        </Link>
                    </div>
                    {/* Offer Card 2: Car Rentals */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100 text-center hover:shadow-xl transition-shadow duration-300">
                        <FaCar className="text-blue-600 text-6xl mb-4 mx-auto" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Car Rentals</h3>
                        <p className="text-gray-700 text-base">
                            Seamlessly rent a car for your journey, with a wide fleet and competitive offer prices.
                        </p>
                        <Link to="/rent-a-car" className="mt-4 inline-block text-blue-600 hover:underline font-semibold">
                            Rent a Car
                        </Link>
                    </div>
                    {/* Offer Card 3: Venue Hire */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100 text-center hover:shadow-xl transition-shadow duration-300">
                        <FaHandshake className="text-blue-600 text-6xl mb-4 mx-auto" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Venue Hire</h3>
                        <p className="text-gray-700 text-base">
                            Discover and book the perfect venue for any event, from conferences to weddings.
                        </p>
                        <Link to="/hire-venue" className="mt-4 inline-block text-blue-600 hover:underline font-semibold">
                            Hire a Venue
                        </Link>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="bg-purple-600 text-white py-16 text-center rounded-3xl shadow-xl mx-auto w-11/12">
                <div className="container mx-auto px-4 md:px-8">
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                        Ready to Plan Your Next Adventure?
                    </h2>
                    <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
                        Join the StayDwell community and let us help you create unforgettable moments.
                    </p>
                    <Link
                        to="/contact-us"
                        className="inline-flex items-center bg-white text-purple-700 font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                    >
                        Contact Our Team
                        <FaPaperPlane className="ml-3" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
