import React, { use, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaFacebook } from "react-icons/fa";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { AuthContext } from "../provider/AuthProvider";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const SocialLogin = () => {
    const auth = getAuth();
    const [error, setError] = useState("");
    const { signIn } = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const provider = new GoogleAuthProvider();
    const handleGoogleSignIn = () => {
        // setLoading(true);
        return signInWithPopup(auth, provider)
            .then((result) => {
                const user = result.user;
                // console.log(user);
                toast.success("User logged in successfully");
                navigate(`${location.state ? location.state : "/"}`);
                return user;
            })
            .catch((error) => {
                toast.error("Error signing in with Google:", error);
                setError(error);
            })
            .finally(() => {
                //setLoading(false);
            });
    };
    return (
        <div>
            <h2 className="font-bold mb-5">Login With</h2>
            <div>
                <button
                    onClick={handleGoogleSignIn}
                    className="btn btn-secondary btn-outline  w-full mb-3"
                >
                    {" "}
                    <FcGoogle size={24} />
                    Google
                </button>
                {/* <button className="btn btn-primary btn-outline w-full mb-3">
          <FaGithub size={24} /> Github
        </button>
        <button className="btn btn-outline btn-accent w-full mb-3">
          <FaFacebook size={24} /> Facebook
        </button> */}
            </div>
        </div>
    );
};

export default SocialLogin;
