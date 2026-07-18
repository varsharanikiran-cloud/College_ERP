const express = require("express");

const router = express.Router();

const {
    addResult,
    getResultsByStudent,
    getSemesterResult,
    getBacklogs,
    calculateCGPA,
} = require("../controllers/resultController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");

router.post(
    "/add",
    verifyToken,
    verifyRole("Principal"),
    addResult
);
router.get(
    "/:studentId/semester/:semester",
    verifyToken,
    getSemesterResult
);
router.get(
    "/:studentId/backlogs",
    verifyToken,
    getBacklogs
);
router.get(
    "/:studentId/cgpa",
    verifyToken,
    calculateCGPA
);
router.get(
    "/:studentId",
    verifyToken,
    getResultsByStudent
);
module.exports = router;