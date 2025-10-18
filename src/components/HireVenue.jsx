import React from 'react';
import { FaUsers, FaMicrophone, FaUtensils, FaBuilding, FaBirthdayCake, FaHandshake, FaDollarSign, FaMapMarkerAlt } from 'react-icons/fa'; // Importing relevant icons
import { Link } from 'react-router';

// Sample data for various venue types
const venueOptions = [
    {
        id: 'VENUE001',
        name: 'Grand Ballroom (Conference/Marriage)',
        image: 'https://i.ibb.co/C5HwBbH4/Grand-Ballroom.png', // Placeholder image
        type: 'Conference, Marriage Ceremony, Gala',
        capacity: 'Up to 500 Guests',
        features: ['State-of-art A/V', 'Customizable Layouts', 'Full Catering Service', 'Dedicated Event Manager'],
        description: 'An expansive and elegant ballroom perfect for large-scale conferences, lavish wedding receptions, and grand galas. Equipped with cutting-edge technology and versatile seating arrangements.',
        starting_price: 5000,
        currency: 'AUD'
    },
    {
        id: 'VENUE002',
        name: 'Exhibition Hall (Trade Fair)',
        image: 'https://i.ibb.co/chHkvtqz/Exhibationhall.png', // Placeholder image
        type: 'Trade Fair, Exhibition, Product Launch',
        capacity: 'Up to 100 Booths / 2000 Guests',
        features: ['High Ceilings', 'Direct Access for Vehicles', 'Multiple Power Outlets', 'High-Speed Internet'],
        description: 'A vast and flexible space designed to host large trade fairs, exhibitions, and product launches. Offers ample space for booths, displays, and high foot traffic.',
        starting_price: 8000,
        currency: 'AUD'
    },
    {
        id: 'VENUE003',
        name: 'Rooftop Terrace (Birthday/Ceremony)',
        image: 'https://i.ibb.co/VFNXZ5C/rooftop-Terrace.png', // Placeholder image
        type: 'Birthday, Anniversary, Cocktail Party, Small Ceremony',
        capacity: 'Up to 150 Guests',
        features: ['Panoramic City Views', 'Outdoor Bar', 'Sound System', 'Flexible Seating'],
        description: 'A stunning open-air rooftop terrace offering breathtaking cityscapes, ideal for memorable birthday celebrations, intimate ceremonies, and vibrant cocktail parties.',
        starting_price: 2500,
        currency: 'AUD'
    },
    {
        id: 'VENUE004',
        name: 'Executive Boardroom (Meeting)',
        image: 'https://i.ibb.co/SXPZSHyZ/boardroom.png', // Placeholder image
        type: 'Business Meeting, Workshop, Presentation',
        capacity: 'Up to 20 Guests',
        features: ['Video Conferencing', 'Whiteboard', 'Projector', 'Coffee & Tea Service'],
        description: 'A professional and private setting for executive meetings, workshops, and presentations. Equipped with all necessary technology for productive discussions.',
        starting_price: 800,
        currency: 'AUD'
    },
    {
        id: 'VENUE005',
        name: 'Garden Pavilion (Marriage/Event)',
        image: 'https://i.ibb.co/V03C7fZz/gardenpavilion.png', // Placeholder image
        type: 'Marriage Ceremony, Outdoor Event, Reception',
        capacity: 'Up to 200 Guests',
        features: ['Lush Gardens', 'Natural Light', 'Outdoor Seating', 'Romantic Ambiance'],
        description: 'A picturesque garden pavilion offering a serene and beautiful setting for outdoor wedding ceremonies, garden parties, and intimate receptions amidst natural beauty.',
        starting_price: 3500,
        currency: 'AUD'
    },
    {
        id: 'VENUE006',
        name: 'Beachfront Event Space',
        image: 'https://i.ibb.co/N6Ydg5b6/beach-Front.png', // Placeholder image for beach venue
        type: 'Wedding / Birthday, Gala, Festival, Private Party',
        capacity: 'Up to 300 Guests',
        features: ['Direct Beach Access', 'Ocean Views', 'Outdoor Lighting', 'Custom Tent Options', 'Sound System'],
        description: 'Host an unforgettable event with the ocean as your backdrop. Our exclusive beachfront space is perfect for romantic weddings, lively beach parties, or elegant open-air galas, offering stunning sunset views.',
        starting_price: 4500,
        currency: 'AUD'
    }

];

const HireVenue = () => {
    return (
        <section className="py-12 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-xl border border-purple-100 my-12 px-6 md:px-10">
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-extrabold text-purple-800 mb-4 leading-tight">
                    Host Your Perfect Event
                </h2>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                    From grand conferences to intimate celebrations, discover our versatile venues tailored to make your special occasion truly unforgettable.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {venueOptions.map(venue => (
                    <div
                        key={venue.id}
                        className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 flex flex-col"
                    >
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src={venue.image}
                                alt={venue.name}
                                className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-105"
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400?text=Venue+Image"; }}
                            />
                            <div className="absolute bottom-3 right-3 bg-purple-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                                {venue.type.split(',')[0].trim()} {/* Display primary type */}
                            </div>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{venue.name}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{venue.description}</p>

                            <div className="flex items-baseline mb-4">
                                <span className="text-purple-700 text-3xl font-extrabold flex items-center">
                                    <FaDollarSign className="text-2xl mr-1" />{venue.starting_price.toLocaleString()}
                                </span>
                                <span className="text-gray-600 text-base ml-1">/ {venue.currency} (starting)</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-gray-700 text-sm mb-6">
                                <span className="flex items-center">
                                    <FaUsers className="mr-2 text-purple-500" /> {venue.capacity}
                                </span>
                                {venue.features.map((feature, index) => (
                                    <span key={index} className="flex items-center">
                                        {feature.includes('A/V') && <FaMicrophone className="mr-2 text-purple-500" />}
                                        {feature.includes('Catering') && <FaUtensils className="mr-2 text-purple-500" />}
                                        {feature.includes('Layouts') && <FaBuilding className="mr-2 text-purple-500" />}
                                        {feature.includes('Bar') && <FaUtensils className="mr-2 text-purple-500" />} {/* Reusing Utensils for bar */}
                                        {feature.includes('Video Conferencing') && <FaMicrophone className="mr-2 text-purple-500" />}
                                        {feature.includes('Gardens') && <FaMapMarkerAlt className="mr-2 text-purple-500" />} {/* Reusing MapMarker for outdoor */}
                                        {!feature.includes('A/V') && !feature.includes('Catering') && !feature.includes('Layouts') && !feature.includes('Bar') && !feature.includes('Video Conferencing') && !feature.includes('Gardens') && <FaBuilding className="mr-2 text-purple-500" />} {/* Generic icon */}
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto">
                                <Link
                                    to={`/hire-venue/${venue.id}`} // Example: Link to a specific venue details page
                                    className="w-full inline-flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-md transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-300"
                                >
                                    Inquire Now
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

export default HireVenue;
