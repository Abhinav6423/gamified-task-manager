import React from 'react';
import { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useFlash } from '../context/flashContext';

const SignupForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [profilePic, setProfilePic] = useState("");
    const { showFlash } = useFlash()

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(name, email, password);
        try {
            const task = await axios.post("http://localhost:3000/api/user/signup", {
                name: name,
                email: email,
                password: password,
                profilePic: profilePic
            }, {
                withCredentials: true
            });

            if (task.status) {
                showFlash(task.data.message || "Signup successful", "success");
                navigate("/profile");
            }
        } catch (error) {
            showFlash(error?.response?.data?.message || "Signup failed", "error");
            console.error(error);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white px-4">
            <div className="backdrop-blur-xl bg-white/10 border border-white/10 shadow-2xl rounded-2xl p-8 w-full max-w-md">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <h2 className="text-2xl font-semibold text-center">Welcome to your growth journey</h2>
                    <p className="text-gray-300 text-sm text-center">Please enter your details to sign up.</p>

                    <form onSubmit={handleSubmit} className="w-full space-y-4">
                        <div className="relative flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-white/5 text-white px-4 py-3 pr-10 rounded-xl border border-white/10 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/5 text-white px-4 py-3 pr-10 rounded-xl border border-white/10 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 text-white px-4 py-3 pr-10 rounded-xl border border-white/10 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Enter Profile Pic url"
                                value={profilePic}
                                onChange={(e) => setProfilePic(e.target.value)}
                                className="w-full bg-white/5 text-white px-4 py-3 pr-10 rounded-xl border border-white/10 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                
                            />
                        </div>

                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="remember" className="accent-blue-500" required />
                            <label htmlFor="remember" className="text-sm text-gray-300">
                                Remember me
                            </label>
                        </div>

                        <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 p-2 rounded-full text-white">
                            Sign up
                        </button>

                        <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                            <span className="w-full border-t border-white/10"></span>
                            OR
                            <span className="w-full border-t border-white/10"></span>
                        </div>

                        <p className="text-center text-gray-400 text-sm pt-4">
                            Already have an account?{' '}
                            <Link to="/" className="text-blue-400 hover:underline">
                                Log in
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;

