import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import HotelCard from './HotelCard';
import RentACar from './RentACar';
import HireVenue from './HireVenue';
import ContactUs from './ContactUs';
import { GoogleMapsProvider } from '../contexts/GoogleMapsContext';

const HomePageContent = () => {


    const { status } = useParams();

    // Fetching the featured Hotels data from the loader
    const loaderData = useLoaderData(status); // Rename to avoid confusion

    // Axios responses put the actual data in a 'data' property
    const topHotelData = loaderData.data;

    //console.log("Top Hotels (after accessing .data): ", topHotelData);

    // Default to empty array if undefined
    // const featuredHotels = topHotelData?.featuredHotels || [];

    // console.log(featuredHotels);


    return (
        <div className="home-page-container">

            <h1 className="text-5xl font-bold text-center my-10">Welcome to Our Hotel Booking Platform</h1>
            <h3 className='text-4xl mx-auto text-center'>Top Rated Hotel  </h3>
            <h3 className='text-2xl mx-auto text-center'>Start Your Journey Today </h3>
            <h2 className="font-bold mb-5">
                Total <span className="text-secondary">{topHotelData.length}</span>{" "}
                Top Rated Hotels
            </h2>
            <section className="my-8 grid grid-cols-3 gap-5">
                {topHotelData.map((hotelData) => (
                    <HotelCard key={hotelData.hotel_id} hotelData={hotelData}></HotelCard>
                ))}
            </section>



            {/* Rent a Car Section */}
            <section>
                <RentACar></RentACar>
            </section>

            {/* Hire a Venue */}
            <section>
                <HireVenue></HireVenue>
            </section>


            {/* Contact Us Section */}
            <section>
                <GoogleMapsProvider>
                    <ContactUs></ContactUs>

                </GoogleMapsProvider>

            </section>



        </div>
    );
};

export default HomePageContent;