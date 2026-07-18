const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
{
    subjectCode: {
        type: String,
        required: true,
        unique: true
    },

    subjectName: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    facultyId: {
        type: String,
        required: true
    },

    credits: {
        type: Number,
        default: 4
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Subject", subjectSchema);