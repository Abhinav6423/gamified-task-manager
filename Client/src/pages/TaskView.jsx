import React, { useEffect } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";

import Navbar from "../components/Navbar";
import { useState } from "react";
import TaskCard from "../components/TaskCard";
import { useNavigate } from "react-router-dom";

import { useFlash } from "../context/flashContext";


export default function TaskView() {

    const { showFlash } = useFlash()

    const [Alltasks, setAllTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const getTasksData = async () => {
        try {
            const res = await axios.get("http://localhost:3000/api/task/allTasks", {
                withCredentials: true
            })
            setAllTasks(res.data.tasks)
            // setLoading(false)
        } catch (error) {
            if (error.response && error.response.status === 401) {
                navigate('/')
            }
        } finally {
            setLoading(false)
        }


    }

    useEffect(() => {
        getTasksData();
    }, [])

    const handleComplete = async (taskId) => {
        try {
            const res = await axios.patch(`http://localhost:3000/api/task/updateStatus/${taskId}`, null, {
                withCredentials: true
            });

            if (res.data.status) {
                const updatedTask = res.data.task;

                // ✅ Only show flash if task is now completed
                if (updatedTask.status === "completed") {
                    showFlash(`🧪 You gained ${updatedTask.xp} XP!`, "success");
                    if (res.data.levelUp) {
                        showFlash(`🎉 You have level Up! `, "success");
                    }
                }

                else if (updatedTask.status === "pending") {
                    showFlash(`🧪 You lost ${updatedTask.xp} XP!`, "error");
                }

                getTasksData();
            } else {
                showFlash(res.data.message || "Something went wrong", "error");
            }

        } catch (error) {
            if (error.response && error.response.status === 401) {
                showFlash(error.response.data.message || "Something went wrong", "error");
                navigate('/');
            } else {
                showFlash("Something went wrong", "error");
            }
        }
    };








    if (loading) {
        return <div className="text-emerald-500 text-2xl font-bold">Fetching your tasks...</div>
    }
    return (
        <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
            {/* Sidebar - Fixed height, scroll independent */}
            <div className="h-full">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                {/* Navbar */}
                <div className="sticky top-0 z-10 bg-transparent backdrop-blur-md">
                    {/* <Navbar /> */}
                </div>

                {/* Main Scrollable Content */}

                {Alltasks.length === 0 ? (
                    <div className="text-emerald-500 text-2xl font-bold">No tasks found</div>
                ) : (
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {Alltasks.map(task => (
                                <TaskCard key={task.id} task={task} onComplete={handleComplete} />
                            ))}
                        </div>
                    </div>
                )}



            </div>
        </div>
    );
}
