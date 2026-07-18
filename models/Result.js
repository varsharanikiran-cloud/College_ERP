const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
{
    studentId:{
        type:String,
        required:true
    },

    subjectCode:{
        type:String,
        required:true
    },

    semester:{
        type:Number,
        required:true
    },

    internalMarks:{
        type:Number,
        required:true
    },

    externalMarks:{
        type:Number,
        required:true
    },

    totalMarks:{
        type:Number
    },

    grade:{
        type:String
    }
},
{
    timestamps:true
});

module.exports = mongoose.model("Result", resultSchema);