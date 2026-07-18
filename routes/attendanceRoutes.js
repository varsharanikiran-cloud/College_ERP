const express = require("express");

const router = express.Router();

const {
    markAttendance,
    getAttendanceByStudent,
    getAttendancePercentage,
} = require("../controllers/attendanceController");

const verifyToken = require("../middleware/authMiddleware");

router.post(
    "/mark",
    verifyToken,
    markAttendance
);
router.get(
    "/percentage/:studentId",
    verifyToken,
    getAttendancePercentage
);
router.get(
    "/:studentId",
    verifyToken,
    getAttendanceByStudent
);
module.exports = router;