import React, { use } from 'react';
import {
    FaPlane,
    FaMapMarkedAlt,
    FaBed,
    FaInfoCircle,
    FaUserCircle,
    FaSignOutAlt,
    FaSignInAlt,
    FaHome,
    FaBars,
} from 'react-icons/fa'; // More travel-related icons
import { Link, NavLink, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logOut } = use(AuthContext);
    const firebaseUserId = user?.uid;

    const handleLogout = () => {
        logOut()
            .then(() => {
                toast.success('Logged out successfully! Come back soon!');
                navigate('/');
            })
            .catch((error) => {
                toast.error('Error logging out. Please try again.');
                console.error('Logout Error:', error);
            });
    };

    // Optional: Function to close dropdowns after click (especially on mobile)
    const closeDropdown = () => {
        const elem = document.activeElement;
        if (elem) {
            elem.blur(); // Remove focus to close dropdown
        }
    };

    const navLinks = (
        <>
            <li>
                <NavLink
                    className={({ isActive }) =>
                        `text-lg font-semibold px-4 py-2 rounded-lg transition-colors duration-200 ${isActive
                            ? 'text-white bg-blue-500 shadow' // Active link styling - vibrant blue
                            : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50' // Inactive link styling - blue hover
                        }`
                    }
                    to="/"
                    onClick={closeDropdown}
                >
                    <FaHome className="inline-block mr-2" /> Home
                </NavLink>
            </li>
            <li>
                <NavLink
                    className={({ isActive }) =>
                        `text-lg font-semibold px-4 py-2 rounded-lg transition-colors duration-200 ${isActive
                            ? 'text-white bg-green-500 shadow' // Active link styling - vibrant green
                            : 'text-gray-700 hover:text-green-600 hover:bg-green-50' // Inactive link styling - green hover
                        }`
                    }
                    to="/browserooms"
                    onClick={closeDropdown}
                >
                    <FaBed className="inline-block mr-2" /> Browse Rooms
                </NavLink>
            </li>
            {/* {user && ( */}
            <li>
                <NavLink
                    className={({ isActive }) =>
                        `text-lg font-semibold px-4 py-2 rounded-lg transition-colors duration-200 ${isActive
                            ? 'text-white bg-yellow-500 shadow' // Active link styling - vibrant yellow
                            : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' // Inactive link styling - yellow hover
                        }`
                    }
                    to={`/mybookings/${firebaseUserId}`}
                    onClick={closeDropdown}
                >
                    <FaMapMarkedAlt className="inline-block mr-2" /> My Bookings
                </NavLink>
            </li>
            {/* )} */}
            <li>
                <NavLink
                    className={({ isActive }) =>
                        `text-lg font-semibold px-4 py-2 rounded-lg transition-colors duration-200 ${isActive
                            ? 'text-white bg-purple-500 shadow' // Active link styling - vibrant purple
                            : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50' // Inactive link styling - purple hover
                        }`
                    }
                    to="/aboutus"
                    onClick={closeDropdown}
                >
                    <FaInfoCircle className="inline-block mr-2" /> About Us
                </NavLink>
            </li>
        </>
    );

    return (
        <div className="navbar bg-white shadow-md">
            {/* Mobile Dropdown */}
            <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-0">
                    <FaBars className="h-6 w-6 text-blue-500" /> {/* Blue mobile menu icon */}
                </div>
                <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow-lg border border-gray-200"
                >
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-start">
                <Link to="/" className="btn btn-ghost text-xl font-bold">
                    <img className="w-25 mr-2" src="/StayDwellLogo.png" alt="StayDwell Logo" />
                    <img className="w-45 mr-2" src="/staydwelltxtimage.png" alt="StayDwell Logo" />
                    {/* <textarea className="text-5xl mt-10" name="" id="">StayDwell</textarea> */}
                </Link>
            </div>
            {/* Desktop Navigation */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2">
                    {navLinks}
                </ul>
            </div>

            {/* Navbar End - User Actions */}
            <div className="navbar-end gap-2">
                {user && (
                    <>
                        {/* Tooltip for User's Email (optional, but good UX) */}
                        <div className="tooltip tooltip-bottom hidden md:block" data-tip={user.email || 'No Email'}>
                            <button
                                onClick={() => navigate('/auth/user-profile')} // Direct navigation to profile
                                className="btn btn-ghost btn-circle avatar border border-blue-300 hover:border-blue-500" // Blue border
                            >
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="User Avatar"
                                        src={
                                            user.photoURL ||
                                            'https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp'
                                        }
                                    />
                                </div>
                            </button>
                        </div>

                        {/* Profile Dropdown for smaller screens / explicit user menu */}
                        <div className="dropdown dropdown-end lg:hidden">
                            {/* Only show on smaller screens */}
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img
                                        alt="User Avatar"
                                        src={
                                            user.photoURL ||
                                            'https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp'
                                        }
                                    />
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow-lg border border-gray-200"
                            >
                                <li>
                                    <span className="text-sm font-semibold text-gray-800 p-2">
                                        {user.displayName || 'Gardener'}
                                    </span>
                                </li>
                                <li>
                                    <span className="text-xs text-gray-500 p-2 break-all">{user.email || 'No Email'}</span>
                                </li>
                                <div className="divider my-0"></div> {/* DaisyUI divider */}
                                <li>
                                    <Link to="/auth/user-profile" onClick={closeDropdown}>
                                        <FaUserCircle className="inline-block mr-2" /> Profile
                                    </Link>
                                </li>
                                <li>
                                    <button onClick={() => { handleLogout(); closeDropdown(); }}>
                                        <FaSignOutAlt className="inline-block mr-2" /> Logout
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </>
                )}

                {/* Login/Logout Button */}
                {user ? (
                    <button
                        onClick={handleLogout}
                        className="btn btn-error text-white font-bold transition-colors duration-200 hover:bg-red-700"
                    >
                        <FaSignOutAlt className="inline-block mr-2" /> Logout
                    </button>
                ) : (
                    <Link
                        to="/auth/login"
                        className="btn btn-success text-white font-bold transition-colors duration-200 hover:bg-green-700"
                    >
                        <FaSignInAlt className="inline-block mr-2" /> Login / Signup
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;