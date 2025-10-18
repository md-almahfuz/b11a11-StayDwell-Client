import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaPhone } from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 shadow-lg">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Company Info */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">

                    <img
                        className="w-24 h-24 object-contain rounded-full mb-4 shadow-md border-2 border-white"
                        src="/StayDwellLogo.png"
                        alt="StayDwell Logo"
                    />
                    <h3 className="text-3xl font-bold mb-3 tracking-wide">StayDwell</h3> {/* Bolder, more spaced title */}
                    <p className="text-sm text-blue-100 mb-3 leading-relaxed">
                        Your ultimate destination for discovering and booking exceptional hotel rooms worldwide. Experience comfort, convenience, and unforgettable stays.
                    </p>
                    <p className="text-xs text-blue-200">
                        &copy; {new Date().getFullYear()} StayDwell. All rights reserved.
                    </p>
                </div>

                {/* Navigation */}
                <div className="text-center md:text-left mt-8 md:mt-0"> {/* Adjusted margin for mobile */}
                    <h3 className="text-xl font-semibold mb-5 border-b-2 border-blue-400 pb-2 inline-block">Explore</h3> {/* Styled heading */}
                    <ul className="text-base text-blue-100 space-y-3"> {/* Larger text, more space */}
                        <li>
                            <Link
                                to="/"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block" // Enhanced hover
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/browsetips"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                            >
                                Browse Rooms
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/mybookings"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                            >
                                My Bookings
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/about-us"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                            >
                                About Us
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Customer Support */}
                <div className="text-center md:text-left mt-8 md:mt-0">
                    <h3 className="text-xl font-semibold mb-5 border-b-2 border-blue-400 pb-2 inline-block">Helpful Links</h3>
                    <ul className="text-base text-blue-100 space-y-3">
                        <li>
                            <Link
                                to="/faq"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                            >
                                FAQ
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/privacy"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                            >
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/terms"
                                className="hover:text-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                            >
                                Terms of Service
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Connect With Us / Contact */}
                <div className="text-center md:text-left mt-8 md:mt-0"> {/* Adjusted margin for mobile */}
                    <h3 className="text-xl font-semibold mb-5 border-b-2 border-blue-400 pb-2 inline-block">Contact & Connect</h3> {/* Styled heading */}
                    <div className="space-y-4 mb-6"> {/* Spaced out contact info */}
                        <p className="text-blue-100 text-base flex items-center justify-center md:justify-start">
                            <FaEnvelope className="mr-3 text-yellow-300" size={20} />
                            <a href="mailto:info@staydwell.com" className="hover:text-yellow-300 transition-colors duration-300">info@staydwell.com</a>
                        </p>
                        <p className="text-blue-100 text-base flex items-center justify-center md:justify-start">
                            <FaPhone className="mr-3 text-yellow-300" size={20} />
                            <a href="tel:+61391234567" className="hover:text-yellow-300 transition-colors duration-300">+61 3 9123 4567</a> {/* Example Australian number */}
                        </p>
                    </div>
                    <div className="flex justify-center md:justify-start space-x-6"> {/* Centered on mobile, left-aligned on desktop */}
                        <Link
                            to="#"
                            className="text-yellow-300 hover:text-white transition-colors duration-300 transform hover:scale-125" // Colorful icons, enhanced hover
                            aria-label="Facebook"
                        >
                            <FaFacebook size={30} />
                        </Link>
                        <Link
                            to="#"
                            className="text-yellow-300 hover:text-white transition-colors duration-300 transform hover:scale-125"
                            aria-label="Twitter"
                        >
                            <FaTwitter size={30} />
                        </Link>
                        <Link
                            to="#"
                            className="text-yellow-300 hover:text-white transition-colors duration-300 transform hover:scale-125"
                            aria-label="Instagram"
                        >
                            <FaInstagram size={30} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Bar with Location */}
            <div className="bg-blue-800 py-4 mt-12">
                <div className="container mx-auto px-6 text-center text-xs text-blue-200">
                    <p>Proudly located in Wollert, Victoria, Australia. | A Place for Every Journey</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;