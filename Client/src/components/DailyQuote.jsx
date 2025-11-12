import React from "react";

export default function DailyQuote() {
    const quotes = [
        "Push yourself. No one else will do it for you.",
        "Discipline is the bridge between goals and success.",
        "You’re not tired. You’re just uninspired. Fix that.",
        "Every day is a battle. Suit up.",
        "You have no limits. Rise and dominate.",
    ];

    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <div className="bg-[#1f2235] backdrop-blur-md border border-blue-500/20 text-white rounded-xl shadow-lg hover:shadow-blue-500/30 transition-all p-6 flex flex-col gap-2">
            {/* Header */}
            <h3 className="text-lg font-semibold text-blue-400 tracking-wider">
                🧠 SYSTEM // Daily Quote
            </h3>

            {/* The Quote */}
            <p className="text-gray-300 italic text-sm font-mono mt-2 px-1">
                “{quote}”
            </p>

            {/* Footer */}
            <p className="text-right text-xs text-gray-500 font-mono mt-3">
                — growOS Stat Engine
            </p>
        </div>
    );
}
