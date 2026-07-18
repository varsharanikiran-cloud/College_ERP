const express = require("express");

const router = express.Router();

const {
    addSubject,
    getAllSubjects,
    getSubjectByCode,
    updateSubject,
    deleteSubject,
} = require("../controllers/subjectController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");

router.post(
    "/add",
    verifyToken,
    verifyRole("Principal"),
    addSubject
);
router.get(
    "/all",
    verifyToken,
    getAllSubjects
);
router.get(
    "/:subjectCode",
    verifyToken,
    getSubjectByCode
);
router.put(
    "/:subjectCode",
    verifyToken,
    verifyRole("Principal"),
    updateSubject
);
router.delete(
    "/:subjectCode",
    verifyToken,
    verifyRole("Principal"),
    deleteSubject
);
module.exports = router;