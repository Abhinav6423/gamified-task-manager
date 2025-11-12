import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import {
    FaThLarge,
    FaExchangeAlt,
    FaTasks,
    FaFileAlt,
    FaSignOutAlt,
    FaBars,
} from "react-icons/fa";
import { useFlash } from "../context/flashContext";
import axios from "axios";

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { showFlash } = useFlash();

    // Prevent background scroll on mobile when sidebar is open
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
    }, [isOpen]);

    const handleLogout = async () => {
        try {
            const res = await axios.get("http://localhost:3000/api/user/logout", {
                withCredentials: true,
            });
            if (res.status === 200) {
                showFlash("Logout successful", "success");
                navigate("/");
            }
        } catch (error) {
            showFlash(error?.response?.data?.message || "Logout failed", "error");
            console.error(error);
        }
    };

    const menuItems = [
        { name: "Dashboard", icon: <FaThLarge />, path: "/profile" },
        { name: "Task Creation", icon: <FaExchangeAlt />, path: "/createTask" },
        { name: "Task Analysis", icon: <FaTasks />, path: "/taskAnalysis" },
        { name: "View Tasks", icon: <FaFileAlt />, path: "/taskview" },
    ];

    return (
        <>
            {/* 📱 Mobile Top Bar */}
            <div className="md:hidden bg-[#1f2235] p-0 flex justify-between items-center z-50 relative">

                <button onClick={() => setIsOpen(true)} className="text-white absolute top-5 left-5 ">
                    <FaBars size={22} />
                </button>
            </div>

            {/* 💻 Desktop Sidebar or Slide-in Sidebar */}
            <div
                className={`
                    fixed top-0 left-0 h-full w-64 bg-[#1f2235] text-white p-5 z-50
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0 md:static md:flex md:flex-col md:justify-between shadow-lg
                `}

            >
                <div className="flex flex-col justify-between h-full">
                    <div>
                        <h1 className="text-2xl font-bold text-blue-400 mb-10 tracking-wider hidden md:block">
                            🌀 growOS
                        </h1>

                        <nav className="space-y-2">
                            {menuItems.map((item, index) => (
                                <Link
                                    to={item.path}
                                    key={index}
                                    onClick={() => setIsOpen(false)}
                                >
                                    <SidebarItem
                                        name={item.name}
                                        icon={item.icon}
                                        active={location.pathname === item.path}
                                    />
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* 🚪 Logout */}
                    <div
                        onClick={handleLogout}
                        className="mt-10 flex items-center gap-2 text-sm cursor-pointer text-gray-400 hover:text-red-400 transition"
                    >
                        <FaSignOutAlt />
                        <span>Log Out</span>
                    </div>
                </div>
            </div>

            {/* 🔘 Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}

function SidebarItem({ name, icon, active }) {
    return (
        <div
            className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 tracking-wide font-mono ${active
                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                : "hover:bg-[#2C2F4A] text-gray-400 hover:text-white"
                }`}
        >
            <span className="text-lg">{icon}</span>
            <span>{name}</span>
        </div>
    );
}
