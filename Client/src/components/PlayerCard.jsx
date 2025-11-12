import React from "react";
import { FaUserCircle, FaFire, FaStar } from "react-icons/fa";

export default function PlayerCard({ name, level, streak, xp, totalXp }) {
    return (
        <div className="bg-[#1f2235] backdrop-blur-md border border-purple-500/20 text-white rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all p-5 flex flex-col gap-4">
            {/* Player Info */}
            <div className="flex items-center gap-4">
                <FaUserCircle size={48} className="text-purple-400 animate-pulse" />
                <div>
                    <h2 className="text-xl font-bold tracking-wide">{name}</h2>
                    <p className="text-sm text-gray-400 font-mono">🪪 Rookie Rank</p>
                </div>
            </div>

            {/* Stats */}
            <div className="flex justify-between mt-3">
                <Stat
                    label="Level"
                    value={level}
                    icon={<FaStar className="text-yellow-400" />}
                />
                <Stat
                    label="Streak"
                    value={streak}
                    icon={<FaFire className="text-orange-500" />}
                />
                <Stat label="XP" value={xp} icon={<FaFire className="text-orange-500" />} />
            </div>
        </div>
    );
}

// 🔹 Reusable Stat Component
function Stat({ label, value, icon }) {
    return (
        <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 font-mono">{label}</span>
            <div className="flex items-center gap-1 text-lg font-semibold tracking-wider">
                {icon}
                <span>{value}</span>
            </div>
        </div>
    );
}
