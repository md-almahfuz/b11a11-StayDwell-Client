import React, { use, useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthProvider';

const Register = () => {
    const { createUser, setUser, updateUserProfile } = use(AuthContext);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();


    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photoURL = form.photoURL.value;
        const email = form.email.value;
        const password = form.password.value;

        //console.log(name, photoURL, email, password);
        createUser(email, password)
            .then((userCredential) => {
                // Signed in
                const user = userCredential.user;
                // console.log(user);
                updateUserProfile({ displayName: name, photoURL: photoURL })
                    .then(() => {

                        setUser({ ...user, displayName: name, photoURL: photoURL });
                        toast.success("User Registered Successfully");
                        navigate("/");
                    })
                    .catch((error) => {
                        const errorCode = error.code;
                        const errorMessage = error.message;
                        toast.error(errorMessage);
                        setUser(user);
                        // ..
                    });
            })
            .catch((error) => {
                // const errorCode = error.code;
                // const errorMessage = error.message;
                if (error.code === "auth/email-already-in-use") {
                    toast.error("Email already in use. Please try another email.");
                } else if (error.code === "auth/invalid-email") {
                    toast.error("Invalid email format. Please check your email.");
                } else if (error.code === "auth/weak-password") {
                    toast.error(
                        "Password Needs at least 6 characters and atleast one upper and lower case letters."
                    );
                } else {
                    toast.error("Registration failed. Please try again.");
                }
            });
    };
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };


    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col ">
                <div className="text-center">
                    <h1 className="text-3xl font-bold my-5">Register Your Account</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleRegister} className="fieldset">
                            <label className="label font-bold">Name</label>
                            <input
                                type="text"
                                name="name"
                                className="input"
                                placeholder="Enter Your Name"
                                required
                            />
                            <label className="label font-bold">Photo URL</label>
                            <input
                                type="text"
                                name="photoURL"
                                className="input"
                                placeholder="Enter Your Photo URL"
                                required
                            />
                            <label className="label font-bold">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="input"
                                placeholder="Enter Your Email"
                                required
                            />
                            <label className="label font-bold">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    className="input input-bordered w-full pr-10"
                                    placeholder="Enter Your Password"
                                    required
                                />
                                <span
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
                                    onClick={togglePasswordVisibility}
                                >
                                    {showPassword ? (
                                        <AiOutlineEyeInvisible size={20} />
                                    ) : (
                                        <AiOutlineEye size={20} />
                                    )}
                                </span>
                            </div>
                            <div>
                                <a className="link link-hover">Accept Terms & Conditions</a>
                            </div>
                            <button className="btn btn-neutral mt-4" type="submit">
                                Register
                            </button>
                            <p className="py-3 font-semibold text-center">
                                Already Have an Account ?{" "}
                                <Link className="text-secondary underline" to="/auth/login">
                                    Login
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;