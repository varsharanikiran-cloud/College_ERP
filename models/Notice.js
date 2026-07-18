const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        postedBy: {
            type: String,
            required: true
        },

        audience: {
            type: String,
            enum: [
                "All",
                "Students",
                "Faculty",
                "HOD",
                "Principal"
            ],
            default: "All"
        },

        department: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Notice", noticeSchema);