const students = require("../models/studentModel");

// GET all students
exports.getAllStudents = (req, res) => {
  res.json(students);
};

// GET student by ID ⭐
exports.getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
};

// ADD student
exports.addStudent = (req, res) => {
  const { name, email, course, marks } = req.body;

  if (!name || !email || !course || !marks) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    email,
    course,
    marks
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
};

// UPDATE FULL student ⭐
exports.updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, email, course, marks } = req.body;

  student.name = name || student.name;
  student.email = email || student.email;
  student.course = course || student.course;
  student.marks = marks || student.marks;

  res.json(student);
};

// DELETE student
exports.deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(index, 1);
  res.json({ message: "Student deleted" });
};