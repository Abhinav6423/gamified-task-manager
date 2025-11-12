import React from "react";
import { FaCheckCircle, FaClipboardList } from "react-icons/fa";

export default function MissionSummary({ totalTasks, completedTasks }) {
    const percent = Math.floor((completedTasks / totalTasks) * 100);

    return (
        <div className="bg-[#1f2235] backdrop-blur-md border border-blue-500/20 text-white rounded-xl shadow-lg hover:shadow-blue-500/30 transition-all p-6 flex flex-col gap-4">
            {/* Header */}
            <h3 className="text-lg font-semibold text-blue-400 flex items-center gap-2 tracking-wide">
                <FaClipboardList className="text-blue-500 animate-pulse" />
                SYSTEM // Mission Summary
            </h3>

            {/* Task Stats */}
            <div className="text-sm text-gray-300 flex justify-between font-mono">
                <p className="flex items-center gap-1 text-xl font-bold" >🧩 Total: <span className="text-white">{totalTasks}</span></p>
                <p className="flex items-center gap-1 text-xl font-bold">✅ Done: <span className="text-green-400">{completedTasks}</span></p>
            </div>

            {/* Glowing Progress Bar */}
            <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-green-400 via-lime-400 to-emerald-500 animate-pulse rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                />
            </div>

            {/* Status Text */}
            <div className="text-sm text-right text-gray-400 font-mono mt-1">
                {percent === 100 ? (
                    <span className="text-green-400 font-bold flex items-center justify-end gap-1 animate-pulse text-lg ">
                        <FaCheckCircle /> SYSTEM // All Missions Complete!
                    </span>
                ) : (
                    `SYSTEM // ${100 - percent}% remaining`
                )}
            </div>
        </div>
    );
}
