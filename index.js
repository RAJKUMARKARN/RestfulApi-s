const path = require('path');
const express = require('express');
const app = express();
const Port = 4444;

app.use(express.urlencoded({ extended: true }));

let students = [
    { id: 1, name: "Aman" },
    { id: 2, name: "Ashutosh" },
    { id: 3, name: "Sparsh" },
];

// PUT request handler to update a student's name by ID
app.put('/students/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    students = students.map((s) => {
        if (s.id == id) {
            return { id: s.id, name };  // Update student's name
        }
        return s;  // Return unchanged student
    });

    res.status(200).send(students);  // Move this outside the map function
});

// DELETE request handler to delete a student by ID
app.delete('/students/:id', (req, res) => {
    const { id } = req.params;

    students = students.filter((s) => s.id != id);  // Filter out the student with the given ID

    res.status(200).send(students);  // Send updated list of students
});

// Start the server
app.listen(Port, (req, res) => {
    console.log(`Server is running at ${Port}`);
});
