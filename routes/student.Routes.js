const express = require('express');
const routes = express.Router();
const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudentById,
    deleteStudentById
} = require('../controllers/student.controller');

// Route to create a new student
routes.post('/', createStudent);

// Route to get all students
routes.get("/", getAllStudents);

// Find student by ID
routes.get("/:id", getStudentById);

// Update student by ID
routes.put("/:id", updateStudentById);
// Update student by ID
routes.delete("/:id", deleteStudentById);

module.exports = routes;