const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({

    studentId: {
        type: String,
        required: true
    },

    totalFee: {
        type: Number,
        required: true
    },

    paidAmount: {
        type: Number,
        default: 0
    },

    pendingAmount: {
        type: Number
    },

    status: {
        type: String,
        enum: ["Paid", "Partial", "Pending"],
        default: "Pending"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Fee",
    feeSchema
);