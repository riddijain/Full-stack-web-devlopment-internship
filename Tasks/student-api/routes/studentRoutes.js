const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");

router.get("/", studentController.getAllStudents);
router.get("/:id", studentController.getStudentById);   // ⭐ new
router.post("/", studentController.addStudent);
router.put("/:id", studentController.updateStudent);   // ⭐ updated
router.delete("/:id", studentController.deleteStudent);

module.exports = router;