const express = require("express");
const router = express.Router();

const { getallTasks, createTask, updateTask,deleteTask } = require("../controller/task.controller");

router.get("/", getallTasks);
router.post("/create-task", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;