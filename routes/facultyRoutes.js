const express = require("express");

const router = express.Router();

const {
    addFaculty,
    getAllFaculty,
    getFacultyById,
    updateFaculty,
    deleteFaculty,
} = require("../controllers/facultyController");


const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");

router.post(
    "/add",
    verifyToken,
    verifyRole("Principal"),
    addFaculty
);
router.get(
    "/all",
    verifyToken,
    getAllFaculty
);
router.get(
    "/:facultyId",
    verifyToken,
    getFacultyById
);
router.put(
    "/:facultyId",
    verifyToken,
    verifyRole("Principal"),
    updateFaculty
);
router.delete(
    "/:facultyId",
    verifyToken,
    verifyRole("Principal"),
    deleteFaculty
);
module.exports = router;