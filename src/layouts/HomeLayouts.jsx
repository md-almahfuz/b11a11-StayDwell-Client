import React from 'react';
import Navbar from '../components/Navbar';
import Loading from '../pages/Loading';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../components/Footer';
import SlickSlider from '../components/SlickSlider';
import { GoogleMapsProvider } from '../contexts/GoogleMapsContext';

const HomeLayouts = () => {
    // Using the useNavigation hook to get the current state of the navigation
    // This will help us determine if the page is loading or not
    const { state } = useNavigation();

    return (

        <div>
            <header>
                <nav className='w-11/12 mx-auto bg-base-100 shadow-sm'>
                    <Navbar></Navbar>
                    <SlickSlider></SlickSlider>
                </nav>

            </header>
            <main className="w-11/12 grid grid-cols-12 mx-auto my-3 gap-5 ">
                <section className="main col-span-11">
                    {state == "loading" ? <Loading /> : <Outlet></Outlet>}
                </section>
            </main>
            <footer>
                <div className="w-11/12 mx-auto my-3 ">
                    <Footer></Footer>
                </div>
            </footer>
        </div>



    );
};

export default HomeLayouts;