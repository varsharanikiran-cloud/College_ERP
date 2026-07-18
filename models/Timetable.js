const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema(
{
    department: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    day: {
        type: String,
        required: true
    },

    period: {
        type: Number,
        required: true
    },

    subjectCode: {
        type: String,
        required: true
    },

    facultyId: {
        type: String,
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model(
    "Timetable",
    timetableSchema
);