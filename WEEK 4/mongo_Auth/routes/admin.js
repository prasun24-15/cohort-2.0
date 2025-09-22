const express = require('express');
const { Admin, User } = require('../db');
const { Course } = require('../db');
const adminMiddleware = require('../middleware/admin');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');
const router = express.Router();
router.post('/signup',async (req,res)=>{
    const username=req.body.username;
    const password=req.body.password;
    const newAdmin=await Admin.create({
        username:username,
        password:password,
    });
    res.status(200).json({message:"Admin created successfully",ID:newAdmin._id});
})
router.post('/signin', async (req, res) => {
    const username=req.body.username;
    const password=req.body.password;
    const user=await Admin.findOne({
        username:username,
        password:password,
    });
    if(user){
        const token=jwt.sign({
            username
        },JWT_SECRET);
        res.json({
            token
        })
    }
    else{
        res.status(401).json({
            message:"Invalid username or password"
        })
    }
});
router.post('/courses',adminMiddleware,async(req,res)=>{
    const title=req.body.title;
    const description=req.body.description;
    const imageLink=req.body.imageLink;
    const price=req.body.price;
    const newCourse=await Course.create({
        title: title,
        description: description,
        imageLink: imageLink,
        price: price,
    });
    res.status(200).json({ message: "Course created successfully", ID: newCourse._id});
});
module.exports=router;