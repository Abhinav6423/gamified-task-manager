import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function CompletedTasksList({ tasks }) {
    return (
        <div className="bg-[#2C2F4A] text-white rounded-xl shadow-md p-5 max-h-64 overflow-y-auto">
            <h4 className="text-lg font-semibold text-green-400 mb-3 font-mono">
                ✅ Completed Tasks
            </h4>

            {tasks.length === 0 ? (
                <p className="text-gray-500 italic">No tasks completed yet.</p>
            ) : (
                <ul className="space-y-3">
                    {tasks.map((task, index) => (
                        <li
                            key={index}
                            className="flex items-center gap-2 text-sm text-green-200 bg-[#1f2235] px-3 py-2 rounded-md hover:bg-green-700/20 transition"
                        >
                            <FaCheckCircle className="text-green-400" />
                            <span>{task.title}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
