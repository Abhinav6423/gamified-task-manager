import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar({ name = "Player_001", profilePic }) {
  return (
    <div className="w-full flex flex-wrap justify-between items-center px-4 sm:px-6 py-3 bg-[#2A2D45] text-black dark:text-white rounded-xl shadow mb-4 transition-all duration-300">

      {/* Left Side: Title */}
      <div className="text-base invisible  md:visible sm:text-lg md:text-xl font-semibold tracking-wider 
        text-blue-600 dark:text-blue-400 font-mono mb-2 sm:mb-0">
        🧭 SYSTEM // Today's Missions
      </div>





      {/* User Info Right side */}
      <div className="   items-center flex  gap-2 text-sm font-mono text-gray-600 dark:text-gray-300">
        {profilePic ? <img src={profilePic} alt="Profile" className="w-10 h-10 rounded-full object-fit-cover object-position-center" /> : <FaUserCircle className="w-8 h-8" />}
        <span className="hidden md:block md:font-semibold md:text-lg">{name}</span>
      </div>
    </div>

  );
}
