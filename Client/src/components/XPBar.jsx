import React from "react";

export default function XPBar({ xp, totalXp }) {
    // const currentXP = 120;
    // const maxXP = 200;
    const progressPercent = Math.min((xp / totalXp) * 100, 100);

    return (
        <div className="bg-[#1f2235] backdrop-blur-md border border-blue-500/20 text-white rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all p-6 flex flex-col gap-4">
            {/* Header */}
            <h3 className="text-lg font-semibold text-purple-400 tracking-wide">
                🎯 SYSTEM // XP Tracker
            </h3>

            {/* XP Text */}
            <div className="flex justify-between text-sm text-gray-300 font-mono">
                <span className="font-bold text-xl">XP: {xp}</span>
                <span className="font-bold text-xl ">{progressPercent.toFixed(0)}%</span>
            </div>

           

            {/* Glowing XP Bar */}
            <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-purple-400 via-violet-500 to-blue-500 animate-pulse transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                ></div>
            </div>

             {/* Total xp text */}
            <div className="flex justify-between text-sm text-gray-300 font-mono">
                <span className="font-bold text-xl">Total XP: {totalXp}</span>
            </div>  

            {/* Level Text */}
            <p className="text-sm text-right text-gray-400 font-mono mt-1">
                SYSTEM // Level 5
            </p>
        </div>
    );
}
