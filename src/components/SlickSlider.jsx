import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from 'react-router';
import hotelSlide1 from '/assets/Shangri-La Sydney.png';
import hotelSlide2 from '/assets/thewave.png';


const SlickSlider = () => {

    const settings = {
        dots: true,
        infinite: true,
        swipe: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 3000, // Added autoplay speed for smoother transition
        slidesToShow: 1,
        slidesToScroll: 1,
        fade: true, // Added fade effect for images
        cssEase: "linear" // Ensures smooth fading
    };

    return (
        <div className="slider-container py-5 relative">
            <Slider {...settings}>
                <div id="slide1" className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
                    <img
                        src={hotelSlide1}
                        className="w-full h-full object-cover"
                        alt="Luxurious Hotel Room"
                    />
                    <div className="absolute inset-0  bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            Your Perfect Getaway Awaits
                        </h2>
                        <p className="text-base md:text-xl text-white mb-8 max-w-2xl drop-shadow-md">
                            Discover comfort and luxury at incredible destinations. Book your dream stay with StayDwell.
                        </p>
                        <Link to="/hoteldetails/68699b1b3bac13d6897d3d91" className="btn btn-primary btn-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
                            Book Now
                        </Link>
                    </div>
                </div>
                {/* <div>
                    <div id="slide1" className="carousel-item relative w-full">
                        <img src={hotelSlide1} className="w-full" alt="Luxurious Hotel Room" />

                    </div>
                    <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            Your Perfect Getaway Awaits
                        </h2>
                        <p className="text-base md:text-xl text-white mb-8 max-w-2xl drop-shadow-md">
                            Discover comfort and luxury at incredible destinations. Book your dream stay with StayDwell.
                        </p>
                        <Link to="/browsetips" className="btn btn-primary btn-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
                            Book Now
                        </Link>
                    </div>

                </div> */}


                <div id="slide2" className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
                    <img
                        src="/assets/Gold Coast.png"
                        className="w-full h-full object-cover"
                        alt="Stunning City View Hotel"
                    />
                    <div className="absolute inset-0  bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            Experience Unforgettable Stays
                        </h2>
                        <p className="text-base md:text-xl text-white mb-8 max-w-2xl drop-shadow-md">
                            From bustling city centers to tranquil retreats, find your ideal accommodation.
                        </p>
                        <Link to="/hoteldetails/68699b1b3bac13d6897d3d8c" className="btn btn-primary btn-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
                            Book Now
                        </Link>
                    </div>
                </div>

                <div id="slide3" className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
                    <img
                        src={hotelSlide2}
                        className="w-full h-full object-cover"
                        alt="Relaxing Beach Resort"
                    />
                    <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            Your Next Adventure Starts Here
                        </h2>
                        <p className="text-base md:text-xl text-white mb-8 max-w-2xl drop-shadow-md">
                            Seamless booking, exceptional choices. Let StayDwell guide your journey.
                        </p>
                        <Link to="/hoteldetails/68699b1b3bac13d6897d3d92" className="btn btn-primary btn-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
                            Book Now
                        </Link>
                    </div>
                </div>
            </Slider>
        </div>
    );
};

export default SlickSlider;