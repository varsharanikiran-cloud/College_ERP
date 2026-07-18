const Fee = require("../models/Fee");


// =======================
// Add Fee
// =======================
exports.addFee = async (req, res) => {

    try {

        const {
            studentId,
            totalFee,
            paidAmount
        } = req.body;

        const pendingAmount =
            totalFee - paidAmount;

        let status = "Pending";

        if (pendingAmount === 0) {
            status = "Paid";
        }
        else if (paidAmount > 0) {
            status = "Partial";
        }

        const fee = await Fee.create({

            studentId,
            totalFee,
            paidAmount,
            pendingAmount,
            status

        });

        res.status(201).json({
            message: "Fee Added Successfully",
            fee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Get All Fees
// =======================
exports.getAllFees = async (req, res) => {

    try {

        const fees = await Fee.find();

        res.status(200).json(fees);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Get Fee By Student
// =======================
exports.getFeeByStudent = async (req, res) => {

    try {

        const fee = await Fee.findOne({
            studentId: req.params.studentId
        });

        if (!fee) {

            return res.status(404).json({
                message: "Fee Record Not Found"
            });

        }

        res.status(200).json(fee);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Update Fee Payment
// =======================
exports.updateFeePayment = async (req, res) => {

    try {

        const fee = await Fee.findOne({
            studentId: req.params.studentId
        });

        if (!fee) {

            return res.status(404).json({
                message: "Fee Record Not Found"
            });

        }

        const { amount } = req.body;

        fee.paidAmount =
            fee.paidAmount + Number(amount);

        fee.pendingAmount =
            fee.totalFee - fee.paidAmount;

        if (fee.pendingAmount <= 0) {

            fee.pendingAmount = 0;
            fee.status = "Paid";

        }
        else {

            fee.status = "Partial";

        }

        await fee.save();

        res.status(200).json({
            message: "Fee Updated Successfully",
            fee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Get Pending Dues
// =======================
exports.getPendingFees = async (req, res) => {

    try {

        const fees = await Fee.find({
            status: {
                $ne: "Paid"
            }
        });

        res.status(200).json(fees);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};