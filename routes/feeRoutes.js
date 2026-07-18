const express = require("express");

const router = express.Router();

const {
    addFee,
    getAllFees,
    getFeeByStudent,
    updateFeePayment,
    getPendingFees
} = require("../controllers/feeController");

const verifyToken = require("../middleware/authMiddleware");
const verifyRole = require("../middleware/roleMiddleware");


// Add Fee
router.post(
    "/add",
    verifyToken,
    verifyRole("Principal"),
    addFee
);


// Get All Fees
router.get(
    "/all",
    verifyToken,
    getAllFees
);


// Get Fee By Student
router.get(
    "/student/:studentId",
    verifyToken,
    getFeeByStudent
);


// Update Fee Payment
router.put(
    "/student/:studentId/pay",
    verifyToken,
    verifyRole("Principal"),
    updateFeePayment
);


// Get Pending Fees
router.get(
    "/pending",
    verifyToken,
    getPendingFees
);

module.exports = router;