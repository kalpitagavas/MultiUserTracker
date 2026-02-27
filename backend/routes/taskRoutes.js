const express=require('express');
const { addUser } = require('../controller/userController');
const { getAllTask, deleteTask, updateTask, getTaskById, addTask } = require('../controller/taskController');
const { protect } = require('../middleware/authMiddleware');
const router=express.Router();


/**
 * @route POST
 * @desc add new task
 * @access private
 */
router.post('/new',protect,addTask)

/**
 * @route GET
 * @desc get all task
 * @access private
 */
router.get('/',protect,getAllTask)


/**
 * @route DELETE
 * @desc delete task by id
 * @access private
 */
router.delete('/:id',protect,deleteTask)

/**
 * @route PUT
 * @desc update task by id
 * @access private
 */
router.put('/:id',protect,updateTask)

/**
 * @route GET
 * @desc get single task by id
 * @access private
 */
router.get('/:id',protect,getTaskById)

module.exports=router