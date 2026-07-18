const express = require("express");

const router = express.Router();

const {
    addTimetable,
    getTimetableBySemester,
    getTimetableByDay,
    updateTimetable,
    deleteTimetable
} = require("../controllers/timetableController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");


// =======================
// Add Timetable
// =======================
router.post(
    "/add",
    verifyToken,
    verifyRole("Principal"),
    addTimetable
);


// =======================
// Get Timetable By Semester
// =======================
router.get(
    "/semester/:semester",
    verifyToken,
    getTimetableBySemester
);


// =======================
// Get Timetable By Day
// =======================
router.get(
    "/day/:day",
    verifyToken,
    getTimetableByDay
);


// =======================
// Update Timetable
// =======================
router.put(
    "/:id",
    verifyToken,
    verifyRole("Principal"),
    updateTimetable
);


// =======================
// Delete Timetable
// =======================
router.delete(
    "/:id",
    verifyToken,
    verifyRole("Principal"),
    deleteTimetable
);

module.exports = router;