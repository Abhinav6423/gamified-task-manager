import Taskmodel from "../models/Task.model.js"
import Usermodel from "../models/User.model.js"

const createTask = async (req, res) => {
    try {
        const userId = req.user.id;


        const { title, description, priority } = req.body;

        if (!title || !description || !priority) {
            return res.status(400).json({ message: "All fields are required", status: false });
        }

        // Calculate XP based on priority
        let taskxp = 20;
        if (priority === "high") taskxp = 30;
        if (priority === "low") taskxp = 10;

        // Create the task
        const newTask = await Taskmodel.create({
            user: userId,
            title,
            description,
            priority,
            xp: taskxp
        });

        // Optionally update user's XP total
        await Usermodel.findByIdAndUpdate(userId, {
            // You're using $inc twice inside the same object, which is invalid syntax. Only the last $inc will be applied, and the first one will be ignored — meaning totalXp won't get updated, only totaltasks will.
            // $inc: { totalXp: taskxp },
            // $inc: { totaltasks: 1 }

            $inc: {
                totalXp: taskxp,
                totaltasks: 1
            }



        });

        res.status(200).json({
            message: "Task created successfully",
            status: true,
            task: newTask
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong", status: false });
    }
};


const showAllTasks = async (req, res) => {
    const userId = req.user.id;

    if (!userId) {
        res.status(400).json({ message: "Unauthorized", status: false });
    }

    try {
        const tasks = await Taskmodel.find({ user: userId });
        res.status(200).json({ message: "Tasks fetched successfully", status: true, tasks });


    } catch (error) {
        res.status(500).json({ message: "Something went wrong", status: false });
    }
}

const statusController = async (req, res) => {
    try {
        const { taskId } = req.params;
        const userId = req.user.id;

        if (!taskId) {
            return res.status(400).json({ message: "Task ID is required", status: false });
        }

        // ✅ Fetch task and user
        const task = await Taskmodel.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found", status: false });
        }

        const user = await Usermodel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found", status: false });
        }

        const originalStatus = task.status;
        task.status = task.status === "pending" ? "completed" : "pending";

        let levelUp = false;

        // ✅ On marking as completed
        if (task.status === "completed") {
            const updatedXp = user.xp + task.xp;
            const finalXp = Math.min(updatedXp, user.totalXp); // Prevent XP abuse

            // Update XP and tasksCompleted
            await Usermodel.findByIdAndUpdate(userId, {
                $set: { xp: finalXp },
                $inc: { tasksCompleted: 1 }
            });

            // Check for level up
            if (finalXp >= user.xpToNextLevel) {
                levelUp = true;
                await Usermodel.findByIdAndUpdate(userId, {
                    $inc: { level: 1 },
                    $set: { xpToNextLevel: user.xpToNextLevel * 2 }
                });
            }
        }

        // ✅ On reverting to pending
        else if (task.status === "pending") {
            if (user.xp >= task.xp) {
                const reducedXp = user.xp - task.xp;

                await Usermodel.findByIdAndUpdate(userId, {
                    $set: { xp: reducedXp },
                    $inc: { tasksCompleted: -1 }
                });
            } else {
                task.status = originalStatus;
                return res.status(400).json({
                    message: "Not enough XP to revert task to pending.",
                    status: false
                });
            }
        }

        await task.save();

        return res.status(200).json({
            message: "Task status updated successfully",
            status: true,
            task,
            levelUp
        });

    } catch (error) {
        console.error("Status toggle error:", error);
        return res.status(500).json({
            message: "Something went wrong",
            status: false
        });
    }
};





const deleteTask = async (req, res) => {
    try {
        const { taskId } = req.params;
        const userId = req.user.id;



        if (!taskId) {
            return res.status(400).json({ message: "Task not found ", status: false });
        }

        if (!userId) {
            return res.status(400).json({ message: "Unauthorized", status: false });
        }


        const task = await Taskmodel.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found", status: false });
        }

        // Optional: Check if the task belongs to the user
        if (task.user.toString() !== userId) {
            return res.status(403).json({ message: "Unauthorized", status: false });
        }

        // Delete the task
        await Taskmodel.findByIdAndDelete(taskId);



        await Usermodel.findByIdAndUpdate(userId, {
            $inc: {
                xp: -task.xp,
                tasksCompleted: tasksCompleted > 0 ? -1 : 0,
                totalXp: -task.xp,
                totaltasks: totaltasks > 0 ? -1 : 0
            }
        });




        res.status(200).json({ message: "Task deleted and XP updated", status: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", status: false });
    }
};



export { createTask, showAllTasks, statusController, deleteTask }