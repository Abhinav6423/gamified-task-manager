import React, { useEffect, useRef } from "react";
import { useFlash } from "../context/flashContext";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import flashSound from "../assets/levelup.mp3"; // ✅ Use any sound you like
import pendingSound from "../assets/pending.mp3"; // ✅ Use any sound you like

export default function FlashMessage() {
    const { flash } = useFlash();
    const audioRef = useRef(null);

    const getSoundByFlash = (flash) => {
        if (!flash) return null;

        const msg = flash.msg.toLowerCase();

        if (msg.includes("lost")) return pendingSound;
        if (msg.includes("gained")) return flashSound;



        return flashSound; // fallback
    };


    useEffect(() => {
        if (!flash) return;

        const selectSound = getSoundByFlash(flash);
        if (!selectSound) return;

        const audio = new Audio(selectSound);

        audio.play().catch((error) => {
            console.error("Error playing audio:", error);
        })

        return () => {
            audio.pause();
        };
    }, [flash]);

    if (!flash) return null;

    return (
        <div
            className={`fixed top-10 left-1/2 transform -translate-x-1/2 z-50 px-6 py-4 min-w-[300px] rounded-xl
                border shadow-xl animate-flash-system
                ${flash.type === "success" ? "border-green-400 bg-[#0f0f0f]/90 text-green-300" : "border-red-400 bg-[#1a0000]/80 text-red-300"}`}
            style={{
                fontFamily: "'Share Tech Mono', monospace",
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "4px 4px"
            }}
        >
            <div className="flex items-center gap-3 text-lg tracking-wide">
                {flash.type === "success" ? (
                    <FaCheckCircle className="text-green-400" size={20} />
                ) : (
                    <FaTimesCircle className="text-red-400" size={20} />
                )}
                <p>{flash.msg}</p>
            </div>
        </div>
    );
}
