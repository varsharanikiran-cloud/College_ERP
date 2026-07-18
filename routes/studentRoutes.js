const express = require("express");

const router = express.Router();

const {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");

router.post(
    "/add",
    verifyToken,
    verifyRole("Principal"),
    addStudent
);

router.get(
    "/all",
    verifyToken,
    getAllStudents
);

router.get(
    "/:studentId",
    verifyToken,
    getStudentById
);

router.put(
    "/:studentId",
    verifyToken,
    verifyRole("Principal"),
    updateStudent
);

router.delete(
    "/:studentId",
    verifyToken,
    verifyRole("Principal"),
    deleteStudent
);

module.exports = router;