import React from "react";
import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";

export default function Taskcreate() {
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
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <TaskForm/>
                </div>
            </div>
        </div>
    );
}
