const express = require("express");
const router = express.Router();
const students = require("../data/studentsData.js");

                
router.get("/", (req, res) => {
    res.status(200).json(students)
});

                   
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: "ID must be a number" });
    }
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student Not Found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Successfully Fetch ",
        data:student
    })
})
                      
router.post("/", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({ message: "Name and course are required" });
    }

    const newId = students.reduce((maxId, student) => Math.max(maxId, student.id), 0) + 1;

    const newStudent = { id: newId, name: name, course: course };
    students.push(newStudent);

    res.status(201).json(newStudent);
});
                
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: "ID must be a number" });
    }
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student Not Found"
        })
    }
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({ message: "Request body must be a JSON object" });
    }

    const hasName = Object.prototype.hasOwnProperty.call(body, "name");
    const hasCourse = Object.prototype.hasOwnProperty.call(body, "course");
    if (!hasName && !hasCourse) {
        return res.status(400).json({ message: "Send name or course to update" });
    }

    if ((hasName && (typeof body.name !== "string" || !body.name.trim())) ||
        (hasCourse && (typeof body.course !== "string" || !body.course.trim()))) {
        return res.status(400).json({ message: "Name and course must be non-empty strings" });
    }

    if (hasName) {
        student.name = body.name;
    }
    if (hasCourse) {
        student.course = body.course;
    }
    res.status(200).json(student);
});
                                //Delete data
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: "ID must be a number" });
    }

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            success:false,
            message: "Student not found" 
        });
    }

    const deleted = students.splice(index, 1);

    res.status(200).json({
        success:true,
        message: "Student deleted",
        student: deleted[0] 
    });
});

module.exports = router;