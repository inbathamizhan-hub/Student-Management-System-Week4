
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary demo data
let students = [
    { id: 1, name: "Thamizh", email: "thamizh@gmail.com", age: 21, course: "B.Tech IT" },
    { id: 2, name: "Arun", email: "arun@gmail.com", age: 22, course: "BCA" },
    { id: 3, name: "Kumar", email: "kumar@gmail.com", age: 20, course: "B.Sc Computer Science" }
];

let nextId = 4;

app.get("/", (req, res) => {
    res.send("Student Management Backend is Running!");
});

app.get("/api/students", (req, res) => {
    res.json(students);
});

app.post("/api/students", (req, res) => {
    const { name, email, age, course } = req.body;

    const student = {
        id: nextId++,
        name,
        email,
        age: Number(age),
        course
    };

    students.push(student);
    res.status(201).json({
        message: "Student added successfully!",
        id: student.id
    });
});

app.put("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students[index] = {
        ...students[index],
        ...req.body,
        id
    };

    res.json({ message: "Student updated successfully!" });
});

app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const exists = students.some(s => s.id === id);

    if (!exists) {
        return res.status(404).json({ message: "Student not found" });
    }

    students = students.filter(s => s.id !== id);
    res.json({ message: "Student deleted successfully!" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Demo server running on port ${PORT}`);
});
