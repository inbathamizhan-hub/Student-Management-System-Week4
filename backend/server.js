
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Student Management Backend is Running!");
});

// Get All Students
app.get("/api/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            console.error("GET ERROR:", err);
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// Add Student
app.post("/api/students", (req, res) => {
    const { name, email, age, course } = req.body;

    const sql = "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, age, course], (err, result) => {
        if (err) {
            console.error("ADD STUDENT ERROR:", err);
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student added successfully!",
            id: result.insertId
        });
    });
});

// Update Student
app.put("/api/students/:id", (req, res) => {
    const { name, email, age, course } = req.body;
    const { id } = req.params;

    const sql = "UPDATE students SET name=?, email=?, age=?, course=? WHERE id=?";

    db.query(sql, [name, email, age, course, id], (err, result) => {
        if (err) {
            console.error("UPDATE ERROR:", err);
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully!" });
    });
});

// Delete Student
app.delete("/api/students/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
        if (err) {
            console.error("DELETE ERROR:", err);
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully!" });
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
