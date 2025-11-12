import React, { useState } from "react";
import { FaStar, FaTasks } from "react-icons/fa";
import axios from "axios";
import { useFlash } from "../context/flashContext";
import { useContext } from "react";
export default function TaskForm() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "medium",
  });


  const { showFlash } = useFlash();

  const getXpReward = (priority) => {
    switch (priority) {
      case "low":
        return 10;
      case "medium":
        return 20;
      case "high":
        return 40;
      default:
        return 10;
    }
  };

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/task/createTask",
        {
          title: task.title,
          description: task.description,
          priority: task.priority,
        },
        {
          withCredentials: true,
        }
      );

      if (res.status === 200) {
        showFlash(res.data.message || "Task created successfully!", "success");
      } else {
        showFlash(res.data.message || "Something went wrong", "error");
      }
    } catch (error) {
      showFlash(error?.response?.data?.message || "Task creation failed", "error");
      console.error(error);
    }

    setTask({
      title: "",
      description: "",
      dueDate: "",
      priority: "medium",
    });
  };




  return (
    <div className="bg-[#2C2F4A] dark:bg-[#1e2135] text-white p-6 rounded-xl shadow-xl w-full max-w-xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-blue-400 font-mono flex items-center gap-2">
          <FaTasks /> Task Creation Panel
        </h2>

      </div>



      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm font-mono">
        {/* Title */}
        <div>
          <label className="block mb-1 text-gray-300">Task Title</label>
          <input
            type="text"
            name="title"
            value={task.title}
            onChange={handleChange}
            required
            placeholder="e.g. Complete assignment"
            className="w-full px-4 py-2 rounded bg-[#1f2235] border border-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 text-gray-300">Description</label>
          <textarea
            name="description"
            value={task.description}
            onChange={handleChange}
            placeholder="Details about the task..."
            rows="3"
            className="w-full px-4 py-2 rounded bg-[#1f2235] border border-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
          ></textarea>
        </div>



        {/* Priority */}
        <div>
          <label className="block mb-1 text-gray-300">Priority</label>
          <select
            name="priority"
            value={task.priority}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-[#1f2235] border border-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 px-4 py-2 rounded-full font-bold tracking-wide transition"
        >
          🚀 Add Task & Gain XP
        </button>
      </form>
    </div>
  );
}
