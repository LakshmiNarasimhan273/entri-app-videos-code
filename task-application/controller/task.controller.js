const taskModel = require("../model/task");

// GET API
const getallTasks = (req, res) => {
    res.status(200).json(taskModel);
}

// POST API
const createTask = (req, res) => {
    const {title, status} = req.body;

    if(!title || !status){
        return res.status(400).json({message: "Both the fields are required"});
    }
    const newTask = {
        id: taskModel.length ? taskModel[taskModel.length - 1].id+1 : 1,
        title,
        status
    };
    taskModel.push(newTask);
    res.status(201).json({message: "Task Created"});
}

// PUT API
const updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const {title, status} = req.body;

    const task = taskModel.find(task => task.id === id);

    if(task){
        task.title = title ?? task.title;
        task.status = status ?? task.status;
        res.status(200).json({message: "Task updated"});
    }else{
        res.status(404).json({message: "Task not found"});
    }
}

// Delete API
const deleteTask = (req, res) => {
    const id = parseInt(req.params.id);
    const index = taskModel.findIndex(task => task.id === id);

    if(index !== -1){
        const deletedTask = taskModel.splice(index, 1);
        res.status(200).json({message: "Task Deleted"});
    }else{
        res.status(404).json({message: "Task not found"});
    }
}

module.exports = {getallTasks, createTask, updateTask, deleteTask};