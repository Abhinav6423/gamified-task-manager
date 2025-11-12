import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import PlayerCard from "../components/PlayerCard";
import XPBar from "../components/XPBar";
import MissionSummary from "../components/MissionSummary";
import DailyQuote from "../components/DailyQuote";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/user/userdetails', {
                    withCredentials: true
                });
                setUserData(res.data.user);
            } catch (error) {
                if (error.response && error.response.status === 401) {
                    navigate('/'); // redirect if unauthorized
                }
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, [navigate]);

    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Build XP Bar",
            description: "Create animated XP tracker component",
            xp: 100,
            dueDate: "2025-07-10",
            priority: "High",
            completed: false,
        },
        {
            id: 2,
            title: "Fix Auth Bug",
            description: "Fix token expiration and logout issues",
            xp: 50,
            dueDate: "2025-07-11",
            priority: "Medium",
            completed: false,
        },
        {
            id: 3,
            title: "Add XP Chart",
            description: "Display XP history over time",
            xp: 70,
            dueDate: "2025-07-12",
            priority: "Low",
            completed: false,
        }
    ]);

    // ✅ Don't render content while loading
    if (loading) {
        return (
            <div className="h-screen flex justify-center items-center bg-gray-900 text-white">
                <p className="animate-pulse text-lg text-blue-400 font-mono">Checking authentication...</p>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-900 text-white">
            {/* Sidebar */}
            <div className="h-full">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                {/* Navbar */}
                <div className="sticky top-0 z-10 bg-transparent backdrop-blur-md">
                    <Navbar name={userData.name} profilePic={userData.profilePic} />
                </div>

                {/* Main Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hidden">
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
                        <PlayerCard name={userData.name} level={userData.level} streak={userData.streak} xp={userData.xp} totalXp={userData.totalXp} />
                        <DailyQuote />
                        <XPBar xp={userData.xp} totalXp={userData.totalXp} />
                        <MissionSummary totalTasks={userData.totaltasks} completedTasks={userData.tasksCompleted} />
                    </div>

                    <h2 className="text-4xl text-emerald-400 font-bold text-center font-mono mt-4">Tasks Still Pending</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tasks.map(task => (
                            <TaskCard key={task.id} task={task} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
