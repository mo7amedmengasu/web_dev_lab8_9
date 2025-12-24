import mongoose from "mongoose";



const Courses = new mongoose.Schema({
    Title: String,
    Description: String,
    InstructorName: String,
    Price: Number,
    Catigory: String,
    EnrolledStudents: Number
});

const CoursesData = mongoose.model('Courses', Courses);
export default CoursesData;