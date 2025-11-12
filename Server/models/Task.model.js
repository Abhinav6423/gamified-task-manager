import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        trim: true,
        required: true
    },

    priority: {
        type: String,
        enum: ["high", "medium", "low"],
        default: "medium"
    },

    xp: {
        type: Number,
        default: 20 // Will be overridden in pre-save based on priority
    },



    status: {
        type: String,
        enum: ["pending", "completed", "failed"],
        default: "pending"
    },

    dueDate: {
        type: Date,
        default: () => {
            const now = new Date();
            now.setHours(23, 59, 59, 999); // End of today
            return now;
        }
    },

    completedAt: {
        type: Date,
        default: null
    },



}, { timestamps: true });

// 🛠 Dynamic XP assignment based on priority before saving
TaskSchema.pre('save', function (next) {
    if (!this.isModified('xp')) {
        switch (this.priority) {
            case 'high':
                this.xp = 30;
                break;
            case 'medium':
                this.xp = 20;
                break;
            case 'low':
                this.xp = 10;
                break;
        }
    }
    next();
});

// 🔍 Virtual field: isExpired
TaskSchema.virtual('isExpired').get(function () {
    return this.status === 'pending' && new Date() > this.dueDate;
});

// Ensure virtuals are included in JSON output
TaskSchema.set("toJSON", { virtuals: true });
TaskSchema.set("toObject", { virtuals: true });

const Task = mongoose.model("Task", TaskSchema);
export default Task;
