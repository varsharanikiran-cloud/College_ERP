const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:["Principal","HOD","Staff","Student"],
        required:true
    },

    department:{
        type:String
    },

    employeeId:{
        type:String,
        unique:true,
        sparse:true
    },
    studentId:{
    type:String,
    unique:true,
    sparse:true
},

    phone:{
        type:String
    },

    status:{
        type:String,
        default:"Active"
    }

},
{
    timestamps:true
});


module.exports = mongoose.model("User",userSchema);