const express = require("express");

const router = express.Router();

const {
    getMyDashboard,
    getStudentDashboard,
    getFacultyDashboard,
    getHodDashboard,
    getPrincipalDashboard
} = require("../controllers/dashboardController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");


// =====================================
// MY DASHBOARD
// =====================================
router.get(
    "/me",
    verifyToken,
    getMyDashboard
);


// =====================================
// STUDENT DASHBOARD
// =====================================
router.get(
    "/student/:studentId",
    verifyToken,
    verifyRole("Student"),
    getStudentDashboard
);


// =====================================
// FACULTY DASHBOARD
// =====================================
router.get(
    "/faculty/:facultyId",
    verifyToken,
    verifyRole("Staff"),
    getFacultyDashboard
);


// =====================================
// HOD DASHBOARD
// =====================================
router.get(
    "/hod/:department",
    verifyToken,
    verifyRole("HOD"),
    getHodDashboard
);


// =====================================
// PRINCIPAL DASHBOARD
// =====================================
router.get(
    "/principal",
    verifyToken,
    verifyRole("Principal"),
    getPrincipalDashboard
);

module.exports = router;