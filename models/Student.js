const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
{
    studentId: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String
    },

    department: {
        type: String,
        required: true
    },

    year: {
        type: Number,
        required: true
    },

    section: {
        type: String,
        required: true
    },

    fatherName: {
        type: String
    },

    fatherPhone: {
        type: String
    },

    fatherOccupation: {
        type: String
    },

    motherName: {
        type: String
    },

    motherPhone: {
        type: String
    },

    motherOccupation: {
        type: String
    }

},
{
    timestamps: true
}
);

module.exports = mongoose.model("Student", studentSchema);