import { createTask, showAllTasks, statusController, deleteTask } from "../controllers/tasks.controller.js";
import express from "express";
const router = express.Router();
import verifyToken from "../middlewares/Auth.middleware.js";


router.post("/createTask", verifyToken, createTask);
router.get("/allTasks", verifyToken, showAllTasks);
router.patch("/updateStatus/:taskId", verifyToken, statusController);
router.delete("/deleteTask/:taskId", verifyToken, deleteTask);





export default router