import React from "react";
import axios from "axios";


export default function TaskCard({ task, onComplete }) {

   

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    };





    return (
        <div className={`relative bg-[#2C2F4A] text-white rounded-xl shadow p-5 transition-all duration-300 border-l-4 
        ${task.status === "completed" ? "border-green-500 opacity-70" : "border-blue-500"}`}>

            {/* ✅ Completed Overlay */}
            {task.status === "completed" && (
                <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full shadow">
                    ✅ Completed
                </div>
            )}

            {/* Title + Priority */}
            <div className="flex justify-between items-center mb-2">
                <h2 className={`text-xl font-semibold tracking-wide ${task.status === "completed" ? "line-through" : ""}`}>
                    {task.title}
                </h2>
                <span
                    className={`text-xs font-bold px-2 py-1 rounded-full 
                ${task.priority === "high"
                            ? "bg-red-500"
                            : task.priority === "medium"
                                ? "bg-yellow-500"
                                : "bg-green-500"}`}
                >
                    {task.priority}
                </span>
            </div>

            {/* Description */}
            <p className={`text-md text-gray-300 mb-2 ${task.status === "completed" ? "line-through" : ""}`}>
                {task.description}
            </p>

            {/* XP + Due Date */}
            <div className="text-sm flex justify-between text-gray-400 mb-3">
                <span className="font-bold text-orange-500 text-lg">🧪 XP: {task.xp}</span>
                <span>📅 Due: {formatDate(task.dueDate)}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => onComplete(task._id || task.id)}
                    className={`text-sm px-3 py-1 ${task.status === "completed" ? "bg-gray-500 hover:bg-yellow-500" : "bg-blue-500 hover:bg-green-500"
                        } rounded-full font-semibold transition`}
                >
                    {task.status === "completed" ? "↩️ Mark as Pending" : "✅ Mark as Complete"}
                </button>

                <button
                    className="text-sm px-3 py-1 bg-orange-500 hover:bg-orange-700 rounded-full font-semibold transition"
                >
                    ✏️ Update Task
                </button>
            </div>
        </div>
    );


}
