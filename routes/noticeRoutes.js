const express = require("express");

const router = express.Router();

const {
    addNotice,
    getAllNotices,
    getNoticeById,
    updateNotice,
    deleteNotice
} = require("../controllers/noticeController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");
// Add Notice (Principal and HOD)
router.post(
    "/",
    verifyToken,
    verifyRole("Principal", "HOD"),
    addNotice
);

// Get All Notices (All Logged-in Users)
router.get(
    "/",
    verifyToken,
    getAllNotices
);

// Get Notice By ID
router.get(
    "/:id",
    verifyToken,
    getNoticeById
);

// Update Notice (Principal and HOD)
router.put(
    "/:id",
    verifyToken,
    verifyRole("Principal", "HOD"),
    updateNotice
);

// Delete Notice (Principal Only)
router.delete(
    "/:id",
    verifyToken,
    verifyRole("Principal"),
    deleteNotice
);

module.exports = router;