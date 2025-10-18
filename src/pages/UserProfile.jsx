import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthProvider';

const UserProfile = () => {
    const { user, updateUserProfile } = React.useContext(AuthContext);
    const [name, setName] = useState("");
    const [photoURL, setPhotoURL] = useState("");
    const [email, setEmail] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.displayName || "");
            setPhotoURL(user.photoURL || "");
            setEmail(user.email || "");
        }
    }, [user]);

    const handleUpdateProfile = (e) => {
        e.preventDefault();

        updateUserProfile({ displayName: name, photoURL: photoURL })
            .then(() => {
                toast.success("Profile updated successfully!");
                setIsEditing(false);
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    const handleEditClick = () => {
        setIsEditing(true);
    };

    const handleCancelClick = () => {
        setIsEditing(false);
        setName(user?.displayName || "");
        setPhotoURL(user?.photoURL || "");
    };
    // Or a redirect to login
    if (!user) {
        return <div>Loading user information...</div>;
    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col">
                <div className="text-center">
                    <h1 className="text-3xl font-bold my-5">Your Profile</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
                    <div className="card-body">
                        {!isEditing ? (
                            <div>
                                <div className="mb-4">
                                    <label className="label font-bold">Name:</label>
                                    <div className="text-lg">{name}</div>
                                </div>
                                <div className="mb-4">
                                    <label className="label font-bold">Photo URL:</label>
                                    <div className="text-sm">{photoURL}</div>
                                </div>
                                <div className="mb-4">
                                    <label className="label font-bold">Email:</label>
                                    <div className="text-lg">{email}</div>
                                </div>
                                <button className="btn btn-primary" onClick={handleEditClick}>
                                    Edit Profile
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleUpdateProfile} className="fieldset">
                                <div className="form-control">
                                    <label className="label font-bold">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="input input-bordered"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label font-bold">Photo URL</label>
                                    <input
                                        type="text"
                                        name="photoURL"
                                        className="input input-bordered"
                                        value={photoURL}
                                        onChange={(e) => setPhotoURL(e.target.value)}
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label font-bold">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="input input-bordered"
                                        value={email}
                                        readOnly
                                        disabled
                                    />
                                    <span className="text-sm text-gray-500">
                                        Email cannot be changed.
                                    </span>
                                </div>
                                <div className="flex justify-end gap-2 mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-ghost"
                                        onClick={handleCancelClick}
                                    >
                                        Cancel
                                    </button>
                                    <button className="btn btn-neutral" type="submit">
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;