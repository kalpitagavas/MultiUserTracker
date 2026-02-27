const express = require('express');
const Task = require('../model/taskModel');

// 1. ADD TASK
const addTask = async (req, res) => {
    try {
        const newTask = await Task.create({...req.body,user:req.user.id});
        res.status(200).json({ success: true, data: newTask, message: 'New Task is Added' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 2. GET ALL TASKS
const getAllTask = async (req, res) => {
    try {
        // req.user.id comes from your 'protect' middleware!
        const getTask = await Task.find({user:req.user.id}).populate('user','name email');
        res.status(200).json({ success: true, data: getTask });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 3. GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        const SingleTask = await Task.findById(req.params.id);
        if (!SingleTask) return res.status(404).json({ success: false, message: 'Task not found' });
        
        res.status(200).json({ success: true, data: SingleTask });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 4. UPDATE TASK
const updateTask = async (req, res) => {
    try {


        let updatedTask = await Task.findById(req.params.id);
        
        if (!updatedTask) return res.status(404).json({ success: false, message: 'Task not found' });
        
        if(updatedTask.user.toString()!==req.user.id){
            res.status(401).json({message:'Not authorixed to Upadte this task'})
        }
         updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });

        res.status(200).json({ success: true, data: updatedTask });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 5. DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findById(req.params.id);
        
        if (!deletedTask) return res.status(404).json({ success: false, message: 'Task not found' });
        
        //CHECK OWNERSHIP: Does the user own this task?
        //We use .toString() because task.user is a MongoDB ObjectId
        if(deletedTask.user.toString()!==req.user.id){
            return res.status(401).json({ message: 'Not authorized to delete this task' });
        }
        await Task.deleteOne();

        res.status(200).json({ success: true, data: deletedTask, message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

module.exports = { deleteTask, updateTask, getAllTask, addTask, getTaskById };