const express = require('express');
const { User } = require('../db');
const { Course } = require('../db');
const userMiddleware = require('../middleware/user');
const router = express.Router();

router.post('/signup', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const newUser = await User.create({
        username: username,
        password: password,
    });
    res.status(200).json({ message: "User created successfully", ID: newUser._id });
})

router.get('/courses', async (req, res) => {
    const courses = await Course.find({});
    res.status(200).json({ courses: courses });
})

router.post('/courses/:courseId', userMiddleware, async (req, res) => {
    const courseId = req.params.courseId;
    const username = req.headers.username;
    await User.updateOne(
        { username: username },
        { $push: { purchasedCourses: courseId } }
    );
    res.status(200).json({ message: "Course purchased successfully" });
});

module.exports = router;

router.get('/purchasedCourses', userMiddleware, async (req, res) => {
    const username = req.headers.username;
    const user = await User.findOne({ username: username });
    const purchasedCourses = await Course.find({
        _id: { $in: user.purchasedCourses }
    });
    res.status(200).json({ purchasedCourses: purchasedCourses });
})
