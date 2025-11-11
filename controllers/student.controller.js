//Import Student Model
const Student = require('../models/student.Model');

// Create and Save a new Student
exports.createStudent = async (req,res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// fetch all students
exports.getAllStudents = async (req,res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        console.error("Error fetching students:", error);
        res.status(500).json({ message: "Server Error" });
    }
}

// find by ID 
exports.getStudentById = async (req,res) =>{
    try {
        const student = await Student.findById(req.params.id);
        if(!student){
            return res.status(404).json({ message: "Student not found" });
        }
        res.json(student);
    } catch (error) {
        console.error("Error fetching student:", error);
        res.status(500).json({ message: "Server Error" });
    }
}

// Update a student by ID
exports.updateStudentById = async (req,res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id , req.body,{
            new : true
        })
        res.json(student);
    } catch (error) {
        console.error("Error updating student:", error);
        res.status(500).json({ message: "Server Error" });
    }
}

// delete student by ID 
exports.deleteStudentById = async (req,res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if(!student){
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        console.error("Error deleting student:", error);
        res.status(500).json({ message: "Server Error" });
    }
}