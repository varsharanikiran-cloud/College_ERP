const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema(
{
    facultyId:{
        type:String,
        required:true,
        unique:true
    },

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    phone:{
        type:String,
        required:true
    },

    department:{
        type:String,
        required:true
    },

    designation:{
        type:String,
        required:true
    },

    qualification:{
        type:String
    },

    experience:{
        type:Number
    }
},
{
    timestamps:true
});

module.exports = mongoose.model("Faculty", facultySchema);