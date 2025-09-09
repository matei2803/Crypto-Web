import React, { useState } from "react";
import './login.css';
import Header from "./Header";
import { Link } from "react-router-dom";

const ProfileEdit = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Update Profile:', { name, email, password });
    }

    return (
        <>
            <Header/>
            <div className="auth-form-container">
                <h1>Edit Profile</h1>
                <form className="register-form" onSubmit={handleSubmit}>
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Your Full Name"
                    />

                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="youremail@example.com"
                    />

                    <label htmlFor="password">Password (leave blank to keep current)</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter new password or leave blank"
                    />

                    <button type="submit">Update Profile</button>
                </form>
            </div>
        </>
    );
};

export default ProfileEdit;
