import React from "react";
import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { FaClipboard, FaClipboardList } from "react-icons/fa";
import AllTasks from "../components/AllTasks";
import PendingTasks from "../components/PendingTasks";
import CompletedTasks from "../components/CompletedTasks";
import TotalTasksList from "../components/TotalTasksList";
import CompletedTasksList from "../components/CompletedTasksList";
import PendingTasksList from "../components/PendingTasksList";
import { useNavigate } from "react-router-dom";

export default function TaskAnalysis() {

    const navigate = useNavigate();
    const [userData, setUserData] = useState(null);
    const [userLoading, setUserLoading] = useState(true);
    const [tasksLoading, setTasksLoading] = useState(true);

    const [Alltasks, setAllTasks] = useState([])

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/user/userdetails', {
                    withCredentials: true
                });
                setUserData(res.data.user);
            } catch (error) {
                if (error.response?.status === 401) {
                    navigate('/');
                }
            } finally {
                setUserLoading(false);
            }
        };

        const getTasksData = async () => {
            try {
                const res = await axios.get("http://localhost:3000/api/task/allTasks", {
                    withCredentials: true
                });
                setAllTasks(res.data.tasks);
            } catch (error) {
                if (error.response?.status === 401) {
                    navigate('/');
                }
            } finally {
                setTasksLoading(false);
            }
        };

        getData();
        getTasksData();
    }, [navigate]);


    if (userLoading || tasksLoading) {
        return <div className="text-center text-emerald-400 text-xl mt-10">Loading task analysis...</div>;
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
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hidden">
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                        <AllTasks count={userData?.totaltasks} />
                       <PendingTasks count={(userData?.totaltasks || 0) - (userData?.tasksCompleted || 0)} />

                        <CompletedTasks count={userData?.tasksCompleted} />

                    </div>

                    <div className="flex gap-6 flex-col">
                        <TotalTasksList tasks={Alltasks} />
                        <CompletedTasksList tasks={Alltasks.filter((task) => task.status === "completed")} />
                        <PendingTasksList tasks={Alltasks.filter((task) => task.status === "pending")} />
                    </div>
                </div>
            </div>
        </div>
    );
}
