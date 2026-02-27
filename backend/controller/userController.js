const express = require('express');
const User = require('../model/UserModel');
const jwt = require('jsonwebtoken')
const bcrypt=require('bcryptjs');
// 1. ADD USER
const register = async (req, res) => {
    try {
        // Corrected req.body (dot instead of comma)
        const newUser = await User.create(req.body); 
        res.status(200).json({ success: true, data: newUser, message: 'New user added' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 2. DELETE USER
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'User not Found' });
        
        res.status(200).json({ success: true, message: 'User Deleted Successfully' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 3. UPDATE USER
const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!user) return res.status(404).json({ success: false, message: 'User not Found' });
        
        res.status(200).json({ success: true, data: user, message: 'User Updated Successfully' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 4. GET SINGLE USER
const singleUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        
        res.status(200).json({ success: true, data: user });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

// 5. GET ALL USERS
const getAllUser = async (req, res) => {
    try {
        const users = await User.find({});
        // Sending the data as an array instead of inside a string message
        res.status(200).json({ success: true, count: users.length, data: users });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

//6. LOGIN USER
const Login=async(req,res)=>{
    try{
        const {email,password}=req.body
        //find user by email id and manually include hidden password which hide in usermodel select:false
        const loginuser=await User.findOne({email}).select('+password')

        if(!loginuser) return res.status(401).json({success:false,message:'User not found'})

        //check if password matches(raw password matched to hashed password or not)
        const isMatch= await bcrypt.compare(password,loginuser.password)
        if(!isMatch) return res.status(401).json({success:false,message:'Invalid Credential'})

        //Create a Token(user who keeps this key)
        const Token=jwt.sign({id:loginuser._id},process.env.JWT_SECRET_KEY,{expiresIn:'1d'})
        
        res.status(200).json({ success: true,Token, message:`Welcome User ${loginuser.name}` });
    }
    catch(err){
        res.status(500).json({success:false,error:err.message})
    }
}

module.exports = { deleteUser, register, getAllUser, updateUser, singleUser, Login };