import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    // 🌀 Gamification stats
    xp: {
        type: Number,
        default: 0
    },

    totalXp: {
        type: Number,
        default: 0
    },

    level: {
        type: Number,
        default: 1
    },
    xpToNextLevel: {
        type: Number,
        default: 200
    },
    goldPoints: {
        type: Number,
        default: 0
    },

    // 🔥 Task stats
    streak: {
        type: Number,
        default: 0
    },
    tasksCompleted: {
        type: Number,
        default: 0
    },
    tasksFailed: {
        type: Number,
        default: 0
    },
    totaltasks: {
        type: Number,
        default: 0
    },

    // 🧍 Avatar / Profile image
    profilePic: {
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    }

}, { timestamps: true });

const User = mongoose.model("User", UserSchema);
export default User;
