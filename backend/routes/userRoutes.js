const express=require('express');
const { getAllUser, register, deleteUser, updateUser, singleUser, Login } = require('../controller/userController');
const { protect } = require('../middleware/authMiddleware');
const router=express.Router();


/**
 * @route GET
 * @desc get all users
 * @access public
 */
router.get("/",getAllUser);


/**
 * @route POST
 * @desc add new user
 * @access public
 */
router.post('/new',register);

/**
 * @route DELETE
 * @desc delete user
 * @access private
 */
router.delete('/:id',protect,deleteUser);

/**
 * @route PUT
 * @desc update user
 * @access private
 */
router.put('/:id',protect,updateUser)

/**
 * @route GET
 * @desc get single user by id
 * @access private
 */
router.get('/:id',protect,singleUser)

/**
 * @route POST
 * @desc login 
 * @access public
 */
router.post('/login',Login)

module.exports=router