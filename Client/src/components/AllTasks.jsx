import React from "react";
import { FaClipboard } from "react-icons/fa";

export default function AllTasks({ count }) {
    return (
        <div className="bg-[#2C2F4A] text-white rounded-xl shadow-md p-5 flex items-center justify-between">
            <div>
                <h4 className="text-lg text-gray-400 font-mono mb-1">Total Tasks</h4>
                <p className="text-2xl font-bold text-blue-400">{count}</p>
            </div>
            <FaClipboard className="text-3xl text-blue-400" />
        </div>
    );
}