import React, { use, useState } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { Link, useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import SocialLogin from './SocialLogin';

const Login = () => {
    const [error, setError] = useState("");

    // Using the use hook to access the AuthContext
    const { signIn } = use(AuthContext);

    // Using the useLocation hook to get the current location
    // This is useful for redirecting the user back to the page they were on after logging in
    // If the user tries to access a private route, they will be redirected to the login page
    const location = useLocation();


    const navigate = useNavigate();
    let errorMessage = "Login failed. Please check your email and password.";
    console.log("Current Location: ", location);

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // console.log(email, password);
        signIn(email, password)
            .then((userCredential) => {
                toast.success("Login Successful!");
                // Signed in
                const user = userCredential.user;
                //console.log(user);

                navigate(`${location.state ? location.state : "/"}`);


                //alert("User logged in successfully");
            })
            .catch((error) => {
                //toast.error("Login failed. Please check your email and password.!");
                // let errorMessage ="Login failed. Please check your email and password.";
                if (error.code === "auth/invalid-credential") {
                    toast.error("Incorrect login/password. Please try again.");
                }
                // } else if (error.code === "auth/wrong-password") {
                //   toast.fail("Incorrect login/password. Please try again.");
                // }
                // Swal.fire({
                //   icon: "error",
                //   title: "Login Failed",
                //   text: errorMessage,
                // });
                const errorCode = error.code;
                const errorMessage = error.message;
                // alert(errorCode, errorMessage);
                setError(errorCode);
            });
    };

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col ">
                <div className="text-center">
                    <h1 className="text-3xl font-bold my-3">Login to Your Account</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleLogin} className="fieldset">
                            <label className="label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="input"
                                placeholder="Email"
                                required
                            />
                            <label className="label">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="input"
                                placeholder="Password"
                                required
                            />
                            <div>
                                <a className="link link-hover">Forgot password?</a>
                            </div>
                            {error && <p className="text-red-500">{error}</p>}

                            <button className="btn btn-neutral mt-4" type="submit">
                                Login
                            </button>
                            <p className="py-3 font-semibold text-center">
                                Don't Have an Account ?{" "}
                                <Link className="text-secondary underline" to="/auth/register">
                                    Register
                                </Link>
                            </p>
                        </form>
                        <SocialLogin />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;