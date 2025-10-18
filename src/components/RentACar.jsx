import React from 'react';
import { FaCar, FaUsers, FaGasPump, FaCogs, FaDollarSign } from 'react-icons/fa'; // Importing relevant icons
import { Link } from 'react-router';

// Sample data for rental cars
const rentalCars = [
    {
        id: 'CAR001',
        name: 'Toyota Camry Hybrid',
        image: 'https://i.ibb.co/GzGS4Nw/toyota-camry.png', // Placeholder image
        daily_rate: 75,
        currency: 'AUD',
        features: ['5 Seats', 'Automatic', 'Air Conditioning', 'Bluetooth'],
        description: 'A comfortable and reliable sedan, perfect for city exploration or longer journeys. Spacious interior and excellent fuel efficiency.',
        offer_price: 65 // Special offer price
    },
    {
        id: 'CAR002',
        name: 'Hyundai Kona',
        image: 'https://i.ibb.co/r2HmWzLT/Hyundai-Kona.png', // Placeholder image
        daily_rate: 85,
        currency: 'AUD',
        features: ['5 Seats', 'Automatic', 'Compact SUV', 'USB Connectivity'],
        description: 'Stylish and agile compact SUV, ideal for navigating diverse terrains and urban landscapes. Enjoy a higher driving position and versatility.',
        offer_price: 75
    },
    {
        id: 'CAR003',
        name: 'Mercedes-Benz C-Class',
        image: 'https://i.ibb.co/hJdn1XB9/Mercedes-Cclass.png', // Placeholder image
        daily_rate: 180,
        currency: 'AUD',
        features: ['5 Seats', 'Automatic', 'Luxury Sedan', 'Premium Audio'],
        description: 'Experience elegance and performance with this premium sedan. Perfect for business trips or a luxurious escape, offering superior comfort and advanced features.',
        offer_price: 150
    },
    {
        id: 'CAR004',
        name: 'Toyota Hiace (Van)',
        image: 'https://i.ibb.co/CpG7XWkW/Toyota-Hiace.png', // Placeholder image
        daily_rate: 120,
        currency: 'AUD',
        features: ['12 Seats', 'Automatic', 'Spacious', 'Luggage Space'],
        description: 'Ideal for group travel or families needing extra space. This reliable van ensures a comfortable journey for all passengers and their luggage.',
        offer_price: 100
    }
];

const RentACar = () => {
    return (
        <section className="py-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-xl border border-blue-100 my-12 px-6 md:px-10">
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 leading-tight">
                    Travel Beyond Your Stay
                </h2>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                    Enhance your journey with our premium car rental services. Choose from a diverse fleet to suit your adventure, whether it's city exploration or scenic drives.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {rentalCars.map(car => (
                    <div
                        key={car.id}
                        className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 flex flex-col"
                    >
                        <div className="relative h-48 overflow-hidden">
                            <img
                                src={car.image}
                                alt={car.name}
                                className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-105"
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400?text=Car+Image"; }}
                            />
                            {car.offer_price && (
                                <div className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                                    Special Offer!
                                </div>
                            )}
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{car.name}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{car.description}</p>

                            <div className="flex items-baseline mb-4">
                                {car.offer_price ? (
                                    <>
                                        <span className="text-red-600 text-3xl font-extrabold flex items-center">
                                            <FaDollarSign className="text-2xl mr-1" />{car.offer_price}
                                        </span>
                                        <span className="text-gray-500 text-lg line-through ml-2">
                                            {car.currency} {car.daily_rate}
                                        </span>
                                    </>
                                ) : (
                                    <span className="text-blue-700 text-3xl font-extrabold flex items-center">
                                        <FaDollarSign className="text-2xl mr-1" />{car.daily_rate}
                                    </span>
                                )}
                                <span className="text-gray-600 text-base ml-1">/ day</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-gray-700 text-sm mb-6">
                                {car.features.map((feature, index) => (
                                    <span key={index} className="flex items-center">
                                        {feature.includes('Seats') && <FaUsers className="mr-2 text-blue-500" />}
                                        {feature.includes('Automatic') && <FaCogs className="mr-2 text-blue-500" />}
                                        {feature.includes('Fuel') && <FaGasPump className="mr-2 text-blue-500" />}
                                        {feature.includes('Air Conditioning') && <FaCar className="mr-2 text-blue-500" />}
                                        {!feature.includes('Seats') && !feature.includes('Automatic') && !feature.includes('Fuel') && !feature.includes('Air Conditioning') && <FaCar className="mr-2 text-blue-500" />} {/* Generic icon */}
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto"> {/* Pushes button to the bottom */}
                                <Link
                                    to={`/rent-a-car/${car.id}`} // Example: Link to a specific car details page
                                    className="w-full inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-md transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                                >
                                    Book Now
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={2}
                                        stroke="currentColor"
                                        className="w-5 h-5 ml-2"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RentACar;
