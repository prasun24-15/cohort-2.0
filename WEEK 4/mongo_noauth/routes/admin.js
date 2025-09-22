const express = require('express');
const adminMiddleware = require('../middleware/admin');
const { Admin } = require('../db');
const { Course } = require('../db');
const router = express.Router();

router.post('/signup', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    await Admin.create({
        username: username,
        password: password,
    });

    res.status(200).json({ message: "Admin created successfully" });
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
})
router.get('/courses',adminMiddleware,async (req,res)=>{
    const courses=await Course.find({});
    res.status(200).json({ courses: courses });
})
module.exports = router;
