import CoursesData from "../models/myDataSchema.js";
import express from "express";

const router = express.Router();

// Get all courses
router.get("/courses", async (req, res) => {
    try {
        const courses = await CoursesData.find();
        res.json(courses);
    } catch (err) {
        res.status(500).send("Error retrieving courses.");
    }
});

// Add a new course
router.post("/courses", async (req, res) => {
    const { Title, Description, InstructorName, Price, Catigory, EnrolledStudents } = req.body;
    const newCourse = new CoursesData({ Title, Description, InstructorName, Price, Catigory, EnrolledStudents });
    try {
        await newCourse.save();
        res.status(201).send("Course added successfully!");
    } catch (err) {
        res.status(500).send("Error adding course.");
    }
});

// Get a specific course by ID
router.get("/courses/:id", async (req, res) => {
    try {
        const course = await CoursesData.findById(req.params.id);
        if (!course) {
            return res.status(404).send("Course not found.");
        }
        res.json(course);
    } catch (err) {
        res.status(500).send("Error retrieving course.");
    }
});

//delete a course by ID
router.delete("/courses/:id", async (req, res) => {
    try {
        const course = await CoursesData.findByIdAndDelete(req.params.id);
        if (!course) {
            return res.status(404).send("Course not found.");
        }
        res.send("Course deleted successfully!");
    } catch (err) {
        res.status(500).send("Error deleting course.");
    }
});

//update a course by ID
router.put("/courses/:id", async (req, res) => {
    const { Title, Description, InstructorName, Price, Catigory, EnrolledStudents } = req.body;
    try {   
        const course = await CoursesData.findByIdAndUpdate(
            req.params.id,
            { Title, Description, InstructorName, Price, Catigory, EnrolledStudents },
            { new: true }
        );  
        if (!course) {
            return res.status(404).send("Course not found.");
        }
        res.send("Course updated successfully!");
    } catch (err) {
        res.status(500).send("Error updating course.");
    }   
});

export default router;