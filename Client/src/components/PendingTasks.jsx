import React from "react";
import { FaClipboardList } from "react-icons/fa";

export default  function PendingTasks({ count }) {
    return (
        <div className="bg-[#2C2F4A] text-white rounded-xl shadow-md p-5 flex items-center justify-between">
            <div>
                <h4 className="text-lg text-gray-400 font-mono mb-1">Pending Tasks</h4>
                <p className="text-2xl font-bold text-yellow-400">{count}</p>
            </div>
            <FaClipboardList className="text-3xl text-yellow-400" />
        </div>
    );
}