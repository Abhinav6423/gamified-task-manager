import React from "react";
import { FaClipboardCheck } from "react-icons/fa";

export default function CompletedTasks({ count }) {
  return (
    <div className="bg-[#2C2F4A] text-white rounded-xl shadow-md p-5 flex items-center justify-between">
      <div>
        <h4 className="text-lg text-gray-400 font-mono mb-1">Completed Tasks</h4>
        <p className="text-2xl font-bold text-green-400">{count}</p>
      </div>
      <FaClipboardCheck className="text-3xl text-green-400" />
    </div>
  );
}
